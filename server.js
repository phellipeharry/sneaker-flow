const http = require('node:http');
const crypto = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const url = require('node:url');
const {
  db,
  DB_PATH,
  initDatabase,
  getNextFriday,
  getPastFriday,
  clearSampleData,
  checkpointDatabase,
  getDatabaseStats,
  restoreDatabase,
  getOrderPaymentSummary,
  recordOrderPayment,
  deleteOrderPayment,
  hashPassword,
  verifyPassword,
  getAuthSecret,
  ensureDefaultUsers,
  generateUniqueBarcodeForPhoto,
  backfillVariationBarcodes,
  applyStockMovement,
  applyOrderDispatchStockDeduction
} = require('./src/db.js');
const { buildTreeSummary, formatCurrency } = require('./src/listGenerator.js');

// Initialize database schema, migrations and seeds
initDatabase();

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');
const UPLOADS_DIR = path.join(PUBLIC_DIR, 'uploads');

if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// MIME types for static file serving
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon'
};

// Helper to parse JSON body
function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
      // 50MB max upload size
      if (body.length > 50 * 1024 * 1024) {
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      if (!body) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()'
};

const loginRateLimitMap = new Map();
const MAX_LOGIN_FAILURES = 5;
const LOGIN_LOCKOUT_MS = 10 * 60 * 1000;

function getClientIp(req) {
  const cfIp = req.headers['cf-connecting-ip'];
  if (cfIp) return String(cfIp).trim();
  const xff = req.headers['x-forwarded-for'];
  if (xff) return String(xff).split(',')[0].trim();
  return req.socket?.remoteAddress || 'unknown';
}

function isSecureRequest(req) {
  const proto = String(req.headers['x-forwarded-proto'] || '').toLowerCase();
  const cfVisitor = String(req.headers['cf-visitor'] || '').toLowerCase();
  return proto === 'https' || cfVisitor.includes('https') || Boolean(req.socket?.encrypted);
}

// Helper to send JSON response
function sendJSON(res, statusCode, data, extraHeaders = {}) {
  res.writeHead(statusCode, {
    ...SECURITY_HEADERS,
    'Content-Type': 'application/json; charset=utf-8',
    ...extraHeaders
  });
  res.end(JSON.stringify(data));
}

function parseCookies(req) {
  const header = req.headers.cookie;
  const cookies = {};
  if (!header) return cookies;
  header.split(';').forEach(part => {
    const idx = part.indexOf('=');
    if (idx === -1) return;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) {
      try { cookies[key] = decodeURIComponent(val); } catch { cookies[key] = val; }
    }
  });
  return cookies;
}

function createSessionToken(user) {
  const payload = {
    uid: user.id,
    iat: Date.now(),
    exp: Date.now() + (30 * 24 * 60 * 60 * 1000)
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', getAuthSecret()).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

function verifySessionToken(token) {
  if (!token || !String(token).includes('.')) return null;
  const parts = String(token).split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;
  try {
    const expectedSig = crypto.createHmac('sha256', getAuthSecret()).update(encoded).digest('base64url');
    const sigBuf = Buffer.from(sig, 'utf8');
    const expectedBuf = Buffer.from(expectedSig, 'utf8');
    if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
      return null;
    }
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    if (!payload || !payload.uid || (payload.exp && Date.now() > payload.exp)) {
      return null;
    }
    const user = db.prepare('SELECT id, username, display_name, role, created_at FROM users WHERE id = ?').get(Number(payload.uid));
    return user || null;
  } catch {
    return null;
  }
}

function getSessionUser(req) {
  const cookies = parseCookies(req);
  return verifySessionToken(cookies.sf_session);
}

function buildSessionCookieHeader(token, maxAgeSeconds = 2592000, isSecure = false) {
  return `sf_session=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAgeSeconds}${isSecure ? '; Secure' : ''}`;
}

// Helper to send errors
function sendError(res, statusCode, message) {
  sendJSON(res, statusCode, { error: message });
}

// Helper to save base64 image into public/uploads
function saveBase64Image(base64Data, filename = 'foto') {
  const matches = String(base64Data).match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
  let buffer;
  let ext = '.png';

  if (matches && matches.length === 3) {
    const mime = matches[1];
    if (mime === 'image/jpeg' || mime === 'image/jpg') ext = '.jpg';
    else if (mime === 'image/png') ext = '.png';
    else if (mime === 'image/webp') ext = '.webp';
    else if (mime === 'image/gif') ext = '.gif';
    buffer = Buffer.from(matches[2], 'base64');
  } else {
    buffer = Buffer.from(String(base64Data), 'base64');
  }

  const cleanFileName = String(filename || 'foto')
    .replace(/[^a-zA-Z0-9_\-\.]/g, '_')
    .replace(/\.[^/.]+$/, '');
  const uniqueName = `${Date.now()}_${Math.random().toString(36).substring(2, 6)}_${cleanFileName}${ext}`;
  const filePath = path.join(UPLOADS_DIR, uniqueName);

  fs.writeFileSync(filePath, buffer);
  return `/uploads/${uniqueName}`;
}

function getEnrichedModel(modelRow) {
  if (!modelRow) return null;
  const suppliers = db.prepare(`
    SELECT 
      ms.id AS link_id,
      ms.supplier_id,
      ms.cost_price,
      ms.notes,
      ms.updated_at,
      c.name AS supplier_name,
      c.phone AS supplier_phone,
      c.photo_url AS supplier_photo
    FROM model_suppliers ms
    JOIN contacts c ON ms.supplier_id = c.id
    WHERE ms.model_id = ?
  `).all(modelRow.id);

  const photos = db.prepare(`
    SELECT * FROM model_photos WHERE model_id = ? ORDER BY is_primary DESC, id ASC
  `).all(modelRow.id);

  const history = db.prepare(`
    SELECT 
      ph.*,
      c.name AS supplier_name
    FROM price_history ph
    LEFT JOIN contacts c ON ph.supplier_id = c.id
    WHERE ph.model_id = ?
    ORDER BY ph.id DESC
    LIMIT 10
  `).all(modelRow.id);

  return {
    ...modelRow,
    suppliers,
    photos,
    history
  };
}

const server = http.createServer(async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const method = req.method;

  // Handle CORS preflight (same-origin only)
  if (method === 'OPTIONS') {
    res.writeHead(204, { ...SECURITY_HEADERS });
    return res.end();
  }

  try {
    // ==========================================
    // AUTHENTICATION & USER PROFILES
    // ==========================================
    const currentUser = getSessionUser(req);

    if (pathname === '/api/auth/status' && method === 'GET') {
      ensureDefaultUsers();
      const profiles = db.prepare('SELECT id, username, display_name, role FROM users ORDER BY id ASC').all();
      return sendJSON(res, 200, {
        authenticated: Boolean(currentUser),
        user: currentUser,
        profiles
      });
    }

    if (pathname === '/api/auth/login' && method === 'POST') {
      const clientIp = getClientIp(req);
      const now = Date.now();
      const rateEntry = loginRateLimitMap.get(clientIp);
      if (rateEntry && rateEntry.lockedUntil && now < rateEntry.lockedUntil) {
        const waitMin = Math.max(1, Math.ceil((rateEntry.lockedUntil - now) / 60000));
        return sendError(res, 429, `Muitas tentativas incorretas. Aguarde ${waitMin} minuto(s) e tente novamente.`);
      }

      const body = await parseBody(req);
      const password = String(body.password || '');
      let user = null;
      if (body.user_id) {
        user = db.prepare('SELECT * FROM users WHERE id = ?').get(Number(body.user_id));
      } else if (body.username) {
        user = db.prepare('SELECT * FROM users WHERE LOWER(username) = LOWER(?)').get(String(body.username).trim());
      }

      if (!user || !verifyPassword(password, user.password_hash)) {
        const nextCount = (rateEntry && (!rateEntry.lockedUntil || now >= rateEntry.lockedUntil) ? rateEntry.count : 0) + 1;
        if (nextCount >= MAX_LOGIN_FAILURES) {
          loginRateLimitMap.set(clientIp, { count: nextCount, lockedUntil: now + LOGIN_LOCKOUT_MS });
          return sendError(res, 429, 'Muitas tentativas incorretas. Acesso temporariamente bloqueado por 10 minutos.');
        }
        loginRateLimitMap.set(clientIp, { count: nextCount, lockedUntil: 0 });
        return sendError(res, 401, 'Perfil ou senha inválidos.');
      }

      loginRateLimitMap.delete(clientIp);

      const safeUser = {
        id: user.id,
        username: user.username,
        display_name: user.display_name,
        role: user.role
      };
      const token = createSessionToken(safeUser);
      return sendJSON(res, 200, { success: true, user: safeUser }, {
        'Set-Cookie': buildSessionCookieHeader(token, 2592000, isSecureRequest(req))
      });
    }

    if (pathname === '/api/auth/logout' && method === 'POST') {
      return sendJSON(res, 200, { success: true }, {
        'Set-Cookie': buildSessionCookieHeader('', 0, isSecureRequest(req))
      });
    }

    // Require active session for all other /api/* endpoints
    if (pathname.startsWith('/api/') && !currentUser) {
      return sendError(res, 401, 'Sessão expirada ou não autenticada. Faça login para continuar.');
    }

    // User Profiles CRUD
    if (pathname === '/api/users' && method === 'GET') {
      const users = db.prepare(`
        SELECT u.id, u.username, u.display_name, u.role, u.created_at,
               (SELECT COUNT(*) FROM orders o WHERE o.user_id = u.id) AS orders_count
        FROM users u
        ORDER BY u.id ASC
      `).all();
      return sendJSON(res, 200, users);
    }

    if (pathname === '/api/users' && method === 'POST') {
      const body = await parseBody(req);
      const displayName = String(body.display_name || '').trim();
      const username = String(body.username || displayName)
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9._-]/g, '');
      const password = String(body.password || '');

      if (!displayName || !username) {
        return sendError(res, 400, 'Nome do perfil e usuário são obrigatórios.');
      }
      if (password.length < 4) {
        return sendError(res, 400, 'A senha deve ter pelo menos 4 caracteres.');
      }
      const existing = db.prepare('SELECT id FROM users WHERE LOWER(username) = LOWER(?)').get(username);
      if (existing) {
        return sendError(res, 400, 'Já existe um perfil com este identificador de login.');
      }
      const role = body.role === 'admin' ? 'admin' : 'operador';
      const result = db.prepare(`
        INSERT INTO users (username, display_name, password_hash, role)
        VALUES (?, ?, ?, ?)
      `).run(username, displayName, hashPassword(password), role);

      const created = db.prepare('SELECT id, username, display_name, role, created_at FROM users WHERE id = ?').get(result.lastInsertRowid);
      return sendJSON(res, 201, { ...created, orders_count: 0 });
    }

    const userIdMatch = pathname.match(/^\/api\/users\/(\d+)$/);
    if (userIdMatch) {
      const targetUserId = Number(userIdMatch[1]);
      if (method === 'PUT') {
        const existing = db.prepare('SELECT * FROM users WHERE id = ?').get(targetUserId);
        if (!existing) return sendError(res, 404, 'Perfil não encontrado.');
        const body = await parseBody(req);
        const displayName = body.display_name !== undefined ? String(body.display_name).trim() : existing.display_name;
        const username = body.username !== undefined
          ? String(body.username).trim().toLowerCase().replace(/[^a-z0-9._-]/g, '')
          : existing.username;
        if (!displayName || !username) {
          return sendError(res, 400, 'Nome e identificador de login são obrigatórios.');
        }
        const collision = db.prepare('SELECT id FROM users WHERE LOWER(username) = LOWER(?) AND id != ?').get(username, targetUserId);
        if (collision) {
          return sendError(res, 400, 'Este identificador de login já está em uso.');
        }
        const role = body.role === 'admin' || body.role === 'operador' ? body.role : existing.role;
        let nextHash = existing.password_hash;
        if (body.password !== undefined && String(body.password).length > 0) {
          if (String(body.password).length < 4) {
            return sendError(res, 400, 'A nova senha deve ter pelo menos 4 caracteres.');
          }
          nextHash = hashPassword(String(body.password));
        }

        db.prepare(`
          UPDATE users
          SET display_name = ?, username = ?, role = ?, password_hash = ?
          WHERE id = ?
        `).run(displayName, username, role, nextHash, targetUserId);

        const updated = db.prepare(`
          SELECT u.id, u.username, u.display_name, u.role, u.created_at,
                 (SELECT COUNT(*) FROM orders o WHERE o.user_id = u.id) AS orders_count
          FROM users u WHERE u.id = ?
        `).get(targetUserId);
        return sendJSON(res, 200, updated);
      }

      if (method === 'DELETE') {
        if (targetUserId === currentUser.id) {
          return sendError(res, 400, 'Você não pode excluir o perfil que está logado no momento.');
        }
        const totalUsers = db.prepare('SELECT COUNT(*) AS count FROM users').get()?.count || 0;
        if (totalUsers <= 1) {
          return sendError(res, 400, 'O sistema precisa manter pelo menos 1 perfil ativo.');
        }
        const ordCount = db.prepare('SELECT COUNT(*) AS count FROM orders WHERE user_id = ?').get(targetUserId)?.count || 0;
        if (ordCount > 0) {
          return sendError(res, 400, `Este perfil possui ${ordCount} pedido(s) vinculado(s) e não pode ser excluído.`);
        }
        db.prepare('DELETE FROM users WHERE id = ?').run(targetUserId);
        return sendJSON(res, 200, { success: true });
      }
    }

    // ==========================================
    // API ROUTES
    // ==========================================

    // Quick Dates (Upcoming Friday, Last Friday, Today)
    if (pathname === '/api/quick-dates' && method === 'GET') {
      return sendJSON(res, 200, {
        today: new Date().toISOString().split('T')[0],
        upcomingFriday: getNextFriday(),
        lastFriday: getPastFriday(1),
        twoWeeksAgoFriday: getPastFriday(2)
      });
    }

    // Clear Mock / Sample Data (Guarantees purely real data from now on)
    if (pathname === '/api/clear-sample-data' && method === 'POST') {
      clearSampleData();
      return sendJSON(res, 200, {
        success: true,
        message: 'Dados de teste removidos com sucesso! O banco agora armazenará exclusivamente seus dados reais.'
      });
    }

    // 1. Dashboard & Financials (including Weekly & Monthly Profit Averages)
    if (pathname === '/api/dashboard' && method === 'GET') {
      const period = parsedUrl.query.period || 'todos'; // dia, semana, mes, ano, todos
      let dateFilter = '';
      const params = [];

      if (period === 'dia') {
        dateFilter = "AND o.order_date = date('now', 'localtime')";
      } else if (period === 'semana') {
        dateFilter = "AND o.order_date >= date('now', 'localtime', '-7 days')";
      } else if (period === 'mes') {
        dateFilter = "AND o.order_date >= date('now', 'localtime', 'start of month')";
      } else if (period === 'ano') {
        dateFilter = "AND o.order_date >= date('now', 'localtime', 'start of year')";
      }

      // Period Revenue, Costs, Profits & Boxes
      const summaryQuery = `
        SELECT 
          COALESCE(SUM(total_amount), 0) AS total_revenue,
          COALESCE(SUM(CASE WHEN is_paid = 1 THEN total_amount ELSE 0 END), 0) AS paid_revenue,
          COALESCE(SUM(CASE WHEN is_paid = 0 THEN total_amount ELSE 0 END), 0) AS pending_revenue,
          COALESCE(SUM(total_boxes), 0) AS total_boxes,
          COALESCE(SUM(total_pairs), 0) AS total_pairs,
          COALESCE(SUM(CASE WHEN is_dispatched = 1 THEN total_boxes ELSE 0 END), 0) AS dispatched_boxes,
          COALESCE(SUM(CASE WHEN is_dispatched = 0 THEN total_boxes ELSE 0 END), 0) AS awaiting_boxes,
          COALESCE(SUM(total_cost), 0) AS total_cost,
          COALESCE(SUM(total_profit), 0) AS total_profit,
          COUNT(*) AS total_orders
        FROM orders o
        WHERE o.user_id = ? ${dateFilter}
      `;
      const periodSummary = db.prepare(summaryQuery).get(currentUser.id);

      const totalRevenue = periodSummary.total_revenue || 0;
      const totalProfit = periodSummary.total_profit || 0;
      const totalCost = periodSummary.total_cost || 0;
      const profitMargin = totalRevenue > 0 ? Number(((totalProfit / totalRevenue) * 100).toFixed(1)) : 0;

      // Activity statistics for Weekly and Monthly Profit Averages
      const activityQuery = `
        SELECT 
          COUNT(DISTINCT dispatch_friday) AS active_fridays,
          COUNT(DISTINCT strftime('%Y-%W', order_date)) AS active_weeks,
          COUNT(DISTINCT strftime('%Y-%m', order_date)) AS active_months,
          MIN(order_date) AS min_order_date,
          MAX(order_date) AS max_order_date
        FROM orders o
        WHERE o.user_id = ? ${dateFilter}
      `;
      const activity = db.prepare(activityQuery).get(currentUser.id);

      let avgWeeklyProfit = 0;
      let avgMonthlyProfit = 0;

      if (period === 'dia') {
        avgWeeklyProfit = totalProfit;
        avgMonthlyProfit = totalProfit;
      } else if (period === 'semana') {
        avgWeeklyProfit = totalProfit;
        avgMonthlyProfit = Number((totalProfit * 4.33).toFixed(2));
      } else if (period === 'mes') {
        avgWeeklyProfit = Number((totalProfit / 4).toFixed(2));
        avgMonthlyProfit = totalProfit;
      } else {
        // 'ano' or 'todos'
        const weeksCount = Math.max(1, activity?.active_fridays || activity?.active_weeks || 1);
        const monthsCount = Math.max(1, activity?.active_months || 1);
        avgWeeklyProfit = Number((totalProfit / weeksCount).toFixed(2));
        avgMonthlyProfit = Number((totalProfit / monthsCount).toFixed(2));
      }

      // Weekly breakdown
      const weeklyBreakdownQuery = `
        SELECT 
          dispatch_friday,
          COUNT(*) AS orders_count,
          COALESCE(SUM(total_amount), 0) AS revenue,
          COALESCE(SUM(total_cost), 0) AS cost,
          COALESCE(SUM(total_profit), 0) AS profit,
          COALESCE(SUM(total_boxes), 0) AS boxes,
          COALESCE(SUM(CASE WHEN is_paid = 1 THEN total_amount ELSE 0 END), 0) AS paid_revenue
        FROM orders o
        WHERE o.user_id = ? ${dateFilter}
        GROUP BY dispatch_friday
        ORDER BY dispatch_friday DESC
        LIMIT 10
      `;
      const weeklyBreakdown = db.prepare(weeklyBreakdownQuery).all(currentUser.id);

      // Monthly breakdown
      const monthlyBreakdownQuery = `
        SELECT 
          strftime('%Y-%m', order_date) AS month_code,
          COUNT(*) AS orders_count,
          COALESCE(SUM(total_amount), 0) AS revenue,
          COALESCE(SUM(total_cost), 0) AS cost,
          COALESCE(SUM(total_profit), 0) AS profit,
          COALESCE(SUM(total_boxes), 0) AS boxes
        FROM orders o
        WHERE o.user_id = ? ${dateFilter}
        GROUP BY month_code
        ORDER BY month_code DESC
        LIMIT 12
      `;
      const monthlyBreakdown = db.prepare(monthlyBreakdownQuery).all(currentUser.id);

      // Global Total Receivable (All Unpaid Orders across all time minus partial payments)
      const receivableQuery = `
        SELECT 
          COALESCE(SUM(MAX(0, o.total_amount - COALESCE((SELECT SUM(amount) FROM order_payments WHERE order_id = o.id), 0))), 0) AS total_receivable,
          COUNT(*) AS unpaid_orders_count
        FROM orders o
        WHERE o.is_paid = 0 AND o.user_id = ?
      `;
      const receivableSummary = db.prepare(receivableQuery).get(currentUser.id);

      // Debtors List (Customers who owe money minus partial payments)
      const debtorsQuery = `
        SELECT 
          c.id AS customer_id,
          c.name AS customer_name,
          c.phone AS customer_phone,
          c.photo_url AS customer_photo,
          COALESCE(SUM(MAX(0, o.total_amount - COALESCE((SELECT SUM(amount) FROM order_payments WHERE order_id = o.id), 0))), 0) AS total_debt,
          COUNT(o.id) AS pending_orders_count,
          GROUP_CONCAT(o.dispatch_friday) AS pending_dates
        FROM orders o
        JOIN contacts c ON o.customer_id = c.id
        WHERE o.is_paid = 0 AND o.user_id = ?
        GROUP BY c.id
        HAVING total_debt > 0
        ORDER BY total_debt DESC
      `;
      const debtors = db.prepare(debtorsQuery).all(currentUser.id);

      // Top Selling Models with Profit
      const topModelsQuery = `
        SELECT 
          oi.model_name,
          SUM(oi.quantity) AS total_boxes,
          SUM(COALESCE(oi.total_pairs, oi.quantity * 12)) AS total_pairs,
          SUM(oi.total_price) AS total_value,
          SUM(oi.total_price - (COALESCE(oi.total_pairs, oi.quantity * 12) * oi.cost_price)) AS total_profit
        FROM order_items oi
        JOIN orders o ON oi.order_id = o.id
        WHERE o.user_id = ? ${dateFilter}
        GROUP BY oi.model_name
        ORDER BY total_boxes DESC
        LIMIT 5
      `;
      const topModels = db.prepare(topModelsQuery).all(currentUser.id);

      // Sales Trend (last 14 days) with profit
      const trendQuery = `
        SELECT 
          order_date,
          SUM(total_amount) AS daily_revenue,
          SUM(total_cost) AS daily_cost,
          SUM(total_profit) AS daily_profit,
          SUM(total_boxes) AS daily_boxes
        FROM orders
        WHERE user_id = ? AND order_date >= date('now', 'localtime', '-14 days')
        GROUP BY order_date
        ORDER BY order_date ASC
      `;
      const salesTrend = db.prepare(trendQuery).all(currentUser.id);

      // Recent Orders with dispatch and payment status
      const recentOrdersQuery = `
        SELECT 
          o.id,
          o.dispatch_friday,
          o.order_date,
          o.total_amount,
          o.total_cost,
          o.total_profit,
          o.total_boxes,
          o.is_paid,
          o.is_dispatched,
          c.name AS customer_name,
          c.phone AS customer_phone,
          COALESCE((SELECT SUM(amount) FROM order_payments WHERE order_id = o.id), 0) AS paid_amount
        FROM orders o
        JOIN contacts c ON o.customer_id = c.id
        WHERE o.user_id = ?
        ORDER BY o.id DESC
        LIMIT 10
      `;
      const recentOrders = db.prepare(recentOrdersQuery).all(currentUser.id);

      return sendJSON(res, 200, {
        period,
        periodSummary: {
          ...periodSummary,
          profit_margin: profitMargin
        },
        profitSummary: {
          total_profit: totalProfit,
          total_cost: totalCost,
          profit_margin: profitMargin,
          avg_weekly_profit: avgWeeklyProfit,
          avg_monthly_profit: avgMonthlyProfit,
          active_weeks: activity?.active_fridays || activity?.active_weeks || 1,
          active_months: activity?.active_months || 1,
          weekly_breakdown: weeklyBreakdown,
          monthly_breakdown: monthlyBreakdown
        },
        receivableSummary,
        debtors,
        topModels,
        salesTrend,
        recentOrders
      });
    }

    // 2. Contacts (Clientes, Fornecedores & Transportadoras)
    const normalizeContactType = (val) => {
      const clean = String(val || '').trim().toLowerCase();
      if (clean === 'fornecedor') return 'fornecedor';
      if (clean === 'transportadora') return 'transportadora';
      return 'cliente';
    };

    const parseRateField = (val) => {
      if (val === undefined || val === null || val === '') return null;
      const n = Number(val);
      return (!isNaN(n) && n >= 0) ? n : null;
    };

    const normalizeFreightRules = (raw) => {
      let obj = {};
      if (typeof raw === 'string' && raw.trim()) {
        try { obj = JSON.parse(raw); } catch (_) { obj = {}; }
      } else if (raw && typeof raw === 'object') {
        obj = raw;
      }
      return {
        destination: String(obj.destination || 'Barracão').trim() || 'Barracão',
        adulto: parseRateField(obj.adulto),
        infantil_bebe: parseRateField(obj.infantil_bebe),
        chinelo: parseRateField(obj.chinelo),
        rule_notes: String(obj.rule_notes || '').trim()
      };
    };

    const formatContactRow = (c) => ({
      ...c,
      nationality: normalizeNationality(c.nationality),
      freight_rate_pair: Math.max(0, Number(c.freight_rate_pair) || 0),
      freight_rules: normalizeFreightRules(c.freight_rules)
    });

    const normalizeNationality = (val) => {
      const clean = String(val || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase();
      if (!clean) return 'brasil';
      if (['brasil', 'brasileiro', 'brasileira', 'br'].includes(clean)) return 'brasil';
      if (['argentina', 'argentino', 'ar'].includes(clean)) return 'argentina';
      if (['paraguai', 'paraguaio', 'paraguaia', 'py'].includes(clean)) return 'paraguai';
      if (['uruguai', 'uruguaio', 'uruguaia', 'uy'].includes(clean)) return 'uruguai';
      if (clean === 'outro' || clean === 'outros') return 'outro';
      return clean;
    };

    const enrichOrderDetails = (ord, includePayments = false) => {
      const items = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(ord.id);
      const enrichedItems = items.map(it => {
        const pairsPerGrade = it.pairs_per_grade || 12;
        const totalPairs = it.total_pairs || ((it.quantity || 1) * pairsPerGrade);
        const cost = it.cost_price || 0;
        const totalCost = totalPairs * cost;
        return {
          ...it,
          pairs_per_grade: pairsPerGrade,
          total_pairs: totalPairs,
          profit: (it.total_price || 0) - totalCost
        };
      });
      const paySummary = getOrderPaymentSummary(ord.id);
      const base = {
        ...ord,
        total_pairs: ord.total_pairs || enrichedItems.reduce((acc, i) => acc + (i.total_pairs || 0), 0),
        paid_amount: paySummary ? paySummary.paid_amount : (ord.is_paid === 1 ? ord.total_amount : 0),
        remaining_amount: paySummary ? paySummary.remaining_amount : (ord.is_paid === 1 ? 0 : ord.total_amount),
        payment_status: paySummary ? paySummary.status : (ord.is_paid === 1 ? 'paid' : 'unpaid'),
        payments_count: paySummary?.payments?.length || 0,
        items: enrichedItems
      };
      if (includePayments) {
        base.payments = paySummary?.payments || [];
      }
      return base;
    };

    if (pathname === '/api/contacts' && method === 'GET') {
      const type = parsedUrl.query.type; // 'cliente' or 'fornecedor'
      let sql = 'SELECT * FROM contacts';
      const params = [];
      if (type) {
        sql += ' WHERE type = ?';
        params.push(type);
      }
      sql += ' ORDER BY name ASC';
      const contacts = db.prepare(sql).all(...params);

      // Enrich contacts with financial/business metrics
      const enriched = contacts.map(raw => {
        const c = formatContactRow(raw);
        if (c.type === 'cliente') {
          const stats = db.prepare(`
            SELECT 
              COALESCE(SUM(total_amount), 0) AS total_spent,
              COALESCE(SUM(CASE WHEN is_paid = 0 THEN MAX(0, total_amount - COALESCE((SELECT SUM(amount) FROM order_payments WHERE order_id = orders.id), 0)) ELSE 0 END), 0) AS total_debt,
              COUNT(*) AS total_orders
            FROM orders
            WHERE customer_id = ? AND user_id = ?
          `).get(c.id, currentUser.id);
          return { ...c, ...stats };
        } else if (c.type === 'fornecedor') {
          // Fornecedor: count models supplied
          const stats = db.prepare(`
            SELECT COUNT(*) AS supplied_models_count
            FROM model_suppliers
            WHERE supplier_id = ?
          `).get(c.id);
          return { ...c, ...stats };
        } else {
          // Transportadora
          return c;
        }
      });

      return sendJSON(res, 200, enriched);
    }

    if (pathname === '/api/contacts' && method === 'POST') {
      const body = await parseBody(req);
      if (!body.name || !body.type) {
        return sendError(res, 400, 'Nome e Tipo são obrigatórios');
      }
      const contactType = normalizeContactType(body.type);
      const freightRatePair = Math.max(0, Number(body.freight_rate_pair) || 0);
      const freightRulesJson = JSON.stringify(normalizeFreightRules(body.freight_rules));
      const stmt = db.prepare(`
        INSERT INTO contacts (type, name, phone, photo_url, notes, nationality, freight_rate_pair, freight_rules)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `);
      const result = stmt.run(
        contactType,
        body.name.trim(),
        (body.phone || '').trim(),
        body.photo_url || (contactType === 'cliente' ? '/assets/client1.svg' : '/assets/supplier1.svg'),
        body.notes || '',
        normalizeNationality(body.nationality),
        freightRatePair,
        freightRulesJson
      );
      const newContact = db.prepare('SELECT * FROM contacts WHERE id = ?').get(result.lastInsertRowid);
      return sendJSON(res, 201, formatContactRow(newContact));
    }

    if (pathname === '/api/contacts/bulk' && method === 'POST') {
      const body = await parseBody(req);
      if (!Array.isArray(body.contacts) || body.contacts.length === 0) {
        return sendError(res, 400, 'Nenhum contato válido enviado para importação');
      }

      const stmt = db.prepare(`
        INSERT INTO contacts (type, name, phone, photo_url, notes, nationality, freight_rate_pair, freight_rules)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `);

      let importedCount = 0;
      let clientsCount = 0;
      let suppliersCount = 0;
      let skippedCount = 0;

      db.exec('BEGIN');
      try {
        for (const item of body.contacts) {
          const name = String(item && item.name ? item.name : '').trim();
          if (!name) {
            skippedCount++;
            continue;
          }
          const type = normalizeContactType(item.type);
          const phone = String(item.phone || '').trim();
          const notes = String(item.notes || '').trim();
          const nationality = normalizeNationality(item.nationality);
          const freightRatePair = Math.max(0, Number(item.freight_rate_pair) || 0);
          const freightRulesJson = JSON.stringify(normalizeFreightRules(item.freight_rules));
          const photoUrl = type === 'cliente' ? '/assets/client1.svg' : '/assets/supplier1.svg';

          stmt.run(type, name, phone, photoUrl, notes, nationality, freightRatePair, freightRulesJson);
          importedCount++;
          if (type === 'fornecedor') suppliersCount++;
          else clientsCount++;
        }
        db.exec('COMMIT');
      } catch (txErr) {
        try { db.exec('ROLLBACK'); } catch (_) {}
        throw txErr;
      }

      if (importedCount === 0) {
        return sendError(res, 400, 'Nenhum contato com nome válido para importar');
      }

      return sendJSON(res, 201, {
        success: true,
        importedCount,
        clientsCount,
        suppliersCount,
        skippedCount
      });
    }

    const contactIdMatch = pathname.match(/^\/api\/contacts\/(\d+)$/);
    if (contactIdMatch) {
      const contactId = Number(contactIdMatch[1]);
      if (method === 'GET') {
        const rawContact = db.prepare('SELECT * FROM contacts WHERE id = ?').get(contactId);
        if (!rawContact) return sendError(res, 404, 'Contato não encontrado');
        const contact = formatContactRow(rawContact);

        if (contact.type === 'cliente') {
          const rawOrders = db.prepare(`
            SELECT *
            FROM orders
            WHERE customer_id = ? AND user_id = ?
            ORDER BY dispatch_friday DESC, id DESC
          `).all(contactId, currentUser.id);

          const orders = rawOrders.map(ord => enrichOrderDetails(ord, false));
          const summary = orders.reduce((acc, ord) => {
            acc.total_orders += 1;
            acc.total_boxes += Number(ord.total_boxes) || 0;
            acc.total_pairs += Number(ord.total_pairs) || 0;
            acc.total_spent += Number(ord.total_amount) || 0;
            acc.total_paid += Number(ord.paid_amount) || 0;
            acc.total_debt += Number(ord.remaining_amount) || 0;
            return acc;
          }, {
            total_orders: 0,
            total_boxes: 0,
            total_pairs: 0,
            total_spent: 0,
            total_paid: 0,
            total_debt: 0
          });

          return sendJSON(res, 200, {
            ...contact,
            ...summary,
            last_order_date: orders[0] ? (orders[0].order_date || orders[0].dispatch_friday) : null,
            orders
          });
        } else if (contact.type === 'fornecedor') {
          const suppliedModels = db.prepare(`
            SELECT ms.*, m.name AS model_name, m.brand AS model_brand, m.category AS model_category
            FROM model_suppliers ms
            JOIN models m ON ms.model_id = m.id
            WHERE ms.supplier_id = ?
            ORDER BY m.name ASC
          `).all(contactId);

          return sendJSON(res, 200, {
            ...contact,
            supplied_models_count: suppliedModels.length,
            supplied_models: suppliedModels,
            orders: []
          });
        } else {
          return sendJSON(res, 200, {
            ...contact,
            orders: []
          });
        }
      }
      if (method === 'PUT') {
        const body = await parseBody(req);
        if (!body.name || !body.name.trim()) {
          return sendError(res, 400, 'Nome é obrigatório');
        }
        const existing = db.prepare('SELECT * FROM contacts WHERE id = ?').get(contactId);
        if (!existing) {
          return sendError(res, 404, 'Contato não encontrado');
        }
        const newType = (['cliente', 'fornecedor', 'transportadora'].includes(body.type)) ? body.type : existing.type;
        const newPhoto = body.photo_url !== undefined && body.photo_url !== '' ? body.photo_url : existing.photo_url;
        const newNationality = body.nationality !== undefined ? normalizeNationality(body.nationality) : normalizeNationality(existing.nationality);
        const newFreightRate = body.freight_rate_pair !== undefined
          ? Math.max(0, Number(body.freight_rate_pair) || 0)
          : Math.max(0, Number(existing.freight_rate_pair) || 0);
        const newFreightRules = body.freight_rules !== undefined
          ? JSON.stringify(normalizeFreightRules(body.freight_rules))
          : JSON.stringify(normalizeFreightRules(existing.freight_rules));

        db.prepare(`
          UPDATE contacts
          SET type = ?, name = ?, phone = ?, photo_url = ?, notes = ?, nationality = ?, freight_rate_pair = ?, freight_rules = ?
          WHERE id = ?
        `).run(
          newType,
          body.name.trim(),
          (body.phone || '').trim(),
          newPhoto,
          (body.notes || '').trim(),
          newNationality,
          newFreightRate,
          newFreightRules,
          contactId
        );
        const updated = db.prepare('SELECT * FROM contacts WHERE id = ?').get(contactId);
        return sendJSON(res, 200, formatContactRow(updated));
      }
      if (method === 'DELETE') {
        // Check if has orders
        const ordersCount = db.prepare('SELECT count(*) as count FROM orders WHERE customer_id = ?').get(contactId);
        if (ordersCount.count > 0) {
          return sendError(res, 400, 'Não é possível excluir contato que possui pedidos vinculados.');
        }
        db.prepare('DELETE FROM contacts WHERE id = ?').run(contactId);
        return sendJSON(res, 200, { success: true });
      }
    }

    // 3. Shoe Models & Catalog
    const normalizeModelCategory = (val) => {
      const clean = String(val || '').trim().toLowerCase();
      return ['chinelo', 'infantil_bebe', 'adulto'].includes(clean) ? clean : '';
    };

    if (pathname === '/api/models' && method === 'GET') {
      const catFilter = normalizeModelCategory(parsedUrl.query.category);
      const models = catFilter
        ? db.prepare('SELECT * FROM models WHERE category = ? ORDER BY name ASC').all(catFilter)
        : db.prepare('SELECT * FROM models ORDER BY name ASC').all();

      const enriched = models.map(m => {
        // Linked suppliers
        const suppliers = db.prepare(`
          SELECT 
            ms.id AS link_id,
            ms.supplier_id,
            ms.cost_price,
            ms.notes,
            ms.updated_at,
            c.name AS supplier_name,
            c.phone AS supplier_phone,
            c.photo_url AS supplier_photo
          FROM model_suppliers ms
          JOIN contacts c ON ms.supplier_id = c.id
          WHERE ms.model_id = ?
        `).all(m.id);

        // Photos
        const photos = db.prepare(`
          SELECT * FROM model_photos WHERE model_id = ? ORDER BY is_primary DESC, id ASC
        `).all(m.id);

        // Price history
        const history = db.prepare(`
          SELECT 
            ph.*,
            c.name AS supplier_name
          FROM price_history ph
          LEFT JOIN contacts c ON ph.supplier_id = c.id
          WHERE ph.model_id = ?
          ORDER BY ph.id DESC
          LIMIT 10
        `).all(m.id);

        return {
          ...m,
          suppliers,
          photos,
          history
        };
      });

      return sendJSON(res, 200, enriched);
    }

    if (pathname === '/api/models' && method === 'POST') {
      const body = await parseBody(req);
      if (!body.name) {
        return sendError(res, 400, 'Nome do modelo é obrigatório');
      }

      const now = new Date().toISOString().replace('T', ' ').substring(0, 19);
      const lastPrice = Number(body.last_purchase_price) || 0;
      const isSpecialGrade = Number(body.is_special_grade) ? 1 : 0;
      const specialNotes = (body.special_grade_notes || '').trim();
      const pairsPerGrade = Math.max(1, Number(body.pairs_per_grade) || 12);
      const category = normalizeModelCategory(body.category);

      const stmt = db.prepare(`
        INSERT INTO models (name, brand, last_purchase_price, last_price_updated_at, description, is_special_grade, special_grade_notes, pairs_per_grade, category)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);

      const resInsert = stmt.run(
        body.name.trim(),
        (body.brand || '').trim(),
        lastPrice,
        lastPrice > 0 ? now : null,
        body.description || '',
        isSpecialGrade,
        specialNotes,
        pairsPerGrade,
        category
      );
      const modelId = resInsert.lastInsertRowid;

      // If supplier provided
      if (body.supplier_id) {
        db.prepare(`
          INSERT INTO model_suppliers (model_id, supplier_id, cost_price, notes)
          VALUES (?, ?, ?, ?)
        `).run(modelId, Number(body.supplier_id), lastPrice, body.supplier_notes || '');

        if (lastPrice > 0) {
          db.prepare(`
            INSERT INTO price_history (model_id, supplier_id, old_price, new_price, changed_at, notes)
            VALUES (?, ?, ?, ?, ?, ?)
          `).run(modelId, Number(body.supplier_id), 0, lastPrice, now, 'Preço de cadastro inicial');
        }
      }

      // Save color variations with linked photos (if provided during registration)
      if (Array.isArray(body.variations) && body.variations.length > 0) {
        const insertVar = db.prepare(`
          INSERT INTO model_photos (model_id, color, cut_type, url, is_primary, cost_price)
          VALUES (?, ?, ?, ?, ?, ?)
        `);
        const hasPrimary = body.variations.some(v => Number(v.is_primary) === 1);
        body.variations.forEach((v, idx) => {
          const color = (v.color || '').trim();
          if (!color && !v.photo_data && !v.url) return;
          let photoUrl = v.url || '/assets/sneaker-default.svg';
          if (v.photo_data) {
            photoUrl = saveBase64Image(v.photo_data, v.filename || `${body.name}_${color || 'var'}`);
          }
          const isPrimary = hasPrimary ? (Number(v.is_primary) === 1 ? 1 : 0) : (idx === 0 ? 1 : 0);
          const costPrice = (v.cost_price !== undefined && v.cost_price !== '' && v.cost_price !== null && !isNaN(Number(v.cost_price)))
            ? Number(v.cost_price)
            : null;
          const insertedPhoto = insertVar.run(modelId, color || 'Padrão', v.cut_type || 'baixa', photoUrl, isPrimary, costPrice);
          const pId = insertedPhoto.lastInsertRowid;
          db.prepare('UPDATE model_photos SET barcode = ? WHERE id = ?').run(generateUniqueBarcodeForPhoto(pId), pId);
        });
      } else if (body.photo_url) {
        // Legacy single initial photo support
        const insertedPhoto = db.prepare(`
          INSERT INTO model_photos (model_id, color, cut_type, url, is_primary, cost_price)
          VALUES (?, ?, ?, ?, 1, NULL)
        `).run(modelId, body.photo_color || 'Padrão', body.photo_cut || 'baixa', body.photo_url);
        const pId = insertedPhoto.lastInsertRowid;
        db.prepare('UPDATE model_photos SET barcode = ? WHERE id = ?').run(generateUniqueBarcodeForPhoto(pId), pId);
      }

      const created = db.prepare('SELECT * FROM models WHERE id = ?').get(modelId);
      return sendJSON(res, 201, getEnrichedModel(created));
    }

    const modelIdMatch = pathname.match(/^\/api\/models\/(\d+)$/);
    if (modelIdMatch) {
      const modelId = Number(modelIdMatch[1]);
      if (method === 'GET') {
        const modelRow = db.prepare('SELECT * FROM models WHERE id = ?').get(modelId);
        if (!modelRow) return sendError(res, 404, 'Modelo não encontrado');
        return sendJSON(res, 200, getEnrichedModel(modelRow));
      }
      if (method === 'PUT') {
        const body = await parseBody(req);
        if (!body.name || !body.name.trim()) {
          return sendError(res, 400, 'Nome do modelo é obrigatório');
        }
        const isSpecialGrade = Number(body.is_special_grade) ? 1 : 0;
        const specialNotes = (body.special_grade_notes || '').trim();
        const pairsPerGrade = Math.max(1, Number(body.pairs_per_grade) || 12);
        const currentRow = db.prepare('SELECT category FROM models WHERE id = ?').get(modelId);
        const category = body.category !== undefined
          ? normalizeModelCategory(body.category)
          : (currentRow ? (currentRow.category || '') : '');

        db.prepare(`
          UPDATE models
          SET name = ?, brand = ?, description = ?, is_special_grade = ?, special_grade_notes = ?, pairs_per_grade = ?, category = ?
          WHERE id = ?
        `).run(
          body.name.trim(),
          (body.brand || '').trim(),
          (body.description || '').trim(),
          isSpecialGrade,
          specialNotes,
          pairsPerGrade,
          category,
          modelId
        );
        const updated = db.prepare('SELECT * FROM models WHERE id = ?').get(modelId);
        return sendJSON(res, 200, getEnrichedModel(updated));
      }
      if (method === 'DELETE') {
        db.prepare('DELETE FROM models WHERE id = ?').run(modelId);
        return sendJSON(res, 200, { success: true });
      }
    }

    // Quick update model category
    const modelCatMatch = pathname.match(/^\/api\/models\/(\d+)\/category$/);
    if (modelCatMatch && method === 'PATCH') {
      const modelId = Number(modelCatMatch[1]);
      const body = await parseBody(req);
      const category = normalizeModelCategory(body.category);
      db.prepare('UPDATE models SET category = ? WHERE id = ?').run(category, modelId);
      const updated = db.prepare('SELECT * FROM models WHERE id = ?').get(modelId);
      if (!updated) return sendError(res, 404, 'Modelo não encontrado');
      return sendJSON(res, 200, { id: modelId, category });
    }

    // Add color variation (with optional photo) to an existing model
    const modelVarMatch = pathname.match(/^\/api\/models\/(\d+)\/variations$/);
    if (modelVarMatch && method === 'POST') {
      const modelId = Number(modelVarMatch[1]);
      const body = await parseBody(req);
      const color = (body.color || '').trim();
      if (!color) {
        return sendError(res, 400, 'Informe o nome da cor / variação');
      }
      const cutType = (body.cut_type || 'baixa').trim();
      let photoUrl = body.url || '/assets/sneaker-default.svg';
      if (body.photo_data) {
        photoUrl = saveBase64Image(body.photo_data, body.filename || `var_${modelId}_${color}`);
      }

      const existingCount = db.prepare('SELECT COUNT(*) AS count FROM model_photos WHERE model_id = ?').get(modelId)?.count || 0;
      const isPrimary = body.is_primary ? 1 : (existingCount === 0 ? 1 : 0);

      if (isPrimary === 1) {
        db.prepare('UPDATE model_photos SET is_primary = 0 WHERE model_id = ?').run(modelId);
      }

      const costPrice = (body.cost_price !== undefined && body.cost_price !== '' && body.cost_price !== null && !isNaN(Number(body.cost_price)))
        ? Number(body.cost_price)
        : null;

      const result = db.prepare(`
        INSERT INTO model_photos (model_id, color, cut_type, url, is_primary, cost_price)
        VALUES (?, ?, ?, ?, ?, ?)
      `).run(modelId, color, cutType, photoUrl, isPrimary, costPrice);

      const newPhotoId = result.lastInsertRowid;
      let customBarcode = body.barcode !== undefined ? String(body.barcode).trim().toUpperCase() : '';
      if (customBarcode) {
        const collision = db.prepare('SELECT id FROM model_photos WHERE UPPER(barcode) = ?').get(customBarcode);
        if (collision) customBarcode = '';
      }
      db.prepare('UPDATE model_photos SET barcode = ? WHERE id = ?')
        .run(customBarcode || generateUniqueBarcodeForPhoto(newPhotoId), newPhotoId);

      const createdVar = db.prepare('SELECT * FROM model_photos WHERE id = ?').get(newPhotoId);
      return sendJSON(res, 201, createdVar);
    }

    // Update model purchase price with history log
    const modelPriceMatch = pathname.match(/^\/api\/models\/(\d+)\/price$/);
    if (modelPriceMatch && method === 'POST') {
      const modelId = Number(modelPriceMatch[1]);
      const body = await parseBody(req);
      const newPrice = Number(body.new_price);
      if (isNaN(newPrice) || newPrice < 0) {
        return sendError(res, 400, 'Preço inválido');
      }

      const current = db.prepare('SELECT last_purchase_price FROM models WHERE id = ?').get(modelId);
      if (!current) {
        return sendError(res, 404, 'Modelo não encontrado');
      }

      const oldPrice = current.last_purchase_price;
      const now = new Date().toISOString().replace('T', ' ').substring(0, 19);

      // Update model record
      db.prepare(`
        UPDATE models
        SET last_purchase_price = ?, last_price_updated_at = ?
        WHERE id = ?
      `).run(newPrice, now, modelId);

      // Record in history
      db.prepare(`
        INSERT INTO price_history (model_id, supplier_id, old_price, new_price, changed_at, notes)
        VALUES (?, ?, ?, ?, ?, ?)
      `).run(modelId, body.supplier_id ? Number(body.supplier_id) : null, oldPrice, newPrice, now, body.notes || 'Atualização de preço de compra');

      // If supplier provided, update or insert in model_suppliers
      if (body.supplier_id) {
        const existingLink = db.prepare(`
          SELECT id FROM model_suppliers WHERE model_id = ? AND supplier_id = ?
        `).get(modelId, Number(body.supplier_id));

        if (existingLink) {
          db.prepare(`
            UPDATE model_suppliers
            SET cost_price = ?, updated_at = ?
            WHERE id = ?
          `).run(newPrice, now, existingLink.id);
        } else {
          db.prepare(`
            INSERT INTO model_suppliers (model_id, supplier_id, cost_price, notes, updated_at)
            VALUES (?, ?, ?, ?, ?)
          `).run(modelId, Number(body.supplier_id), newPrice, body.notes || '', now);
        }
      }

      return sendJSON(res, 200, {
        success: true,
        model_id: modelId,
        old_price: oldPrice,
        new_price: newPrice,
        updated_at: now
      });
    }

    // Link Supplier to Model
    const modelSupMatch = pathname.match(/^\/api\/models\/(\d+)\/suppliers$/);
    if (modelSupMatch && method === 'POST') {
      const modelId = Number(modelSupMatch[1]);
      const body = await parseBody(req);
      const supplierId = Number(body.supplier_id);
      const costPrice = Number(body.cost_price) || 0;
      const notes = body.notes || '';
      const now = new Date().toISOString().replace('T', ' ').substring(0, 19);

      const existing = db.prepare('SELECT id FROM model_suppliers WHERE model_id = ? AND supplier_id = ?').get(modelId, supplierId);
      if (existing) {
        db.prepare(`
          UPDATE model_suppliers
          SET cost_price = ?, notes = ?, updated_at = ?
          WHERE id = ?
        `).run(costPrice, notes, now, existing.id);
      } else {
        db.prepare(`
          INSERT INTO model_suppliers (model_id, supplier_id, cost_price, notes, updated_at)
          VALUES (?, ?, ?, ?, ?)
        `).run(modelId, supplierId, costPrice, notes, now);
      }

      return sendJSON(res, 200, { success: true });
    }

    const modelSupDeleteMatch = pathname.match(/^\/api\/models\/(\d+)\/suppliers\/(\d+)$/);
    if (modelSupDeleteMatch && method === 'DELETE') {
      const modelId = Number(modelSupDeleteMatch[1]);
      const supplierId = Number(modelSupDeleteMatch[2]);
      db.prepare('DELETE FROM model_suppliers WHERE model_id = ? AND supplier_id = ?').run(modelId, supplierId);
      return sendJSON(res, 200, { success: true });
    }

    // Update or Delete model color variation / photo
    const photoIdMatch = pathname.match(/^\/api\/photos\/(\d+)$/);
    if (photoIdMatch) {
      const photoId = Number(photoIdMatch[1]);
      if (method === 'PUT') {
        const current = db.prepare('SELECT * FROM model_photos WHERE id = ?').get(photoId);
        if (!current) return sendError(res, 404, 'Variação / foto não encontrada');

        const body = await parseBody(req);
        const color = body.color !== undefined ? String(body.color).trim() || current.color : current.color;
        const cutType = body.cut_type !== undefined ? String(body.cut_type).trim() || current.cut_type : current.cut_type;
        let photoUrl = current.url;

        if (body.photo_data) {
          photoUrl = saveBase64Image(body.photo_data, body.filename || `var_${current.model_id}_${color}`);
        } else if (body.url) {
          photoUrl = body.url;
        }

        const isPrimary = body.is_primary !== undefined ? (Number(body.is_primary) ? 1 : 0) : current.is_primary;
        if (isPrimary === 1) {
          db.prepare('UPDATE model_photos SET is_primary = 0 WHERE model_id = ?').run(current.model_id);
        }

        const costPrice = (body.cost_price !== undefined)
          ? ((body.cost_price !== '' && body.cost_price !== null && !isNaN(Number(body.cost_price))) ? Number(body.cost_price) : null)
          : current.cost_price;

        let nextBarcode = current.barcode;
        if (body.barcode !== undefined) {
          const cleanCode = String(body.barcode || '').trim().toUpperCase();
          if (cleanCode) {
            const collision = db.prepare('SELECT id FROM model_photos WHERE UPPER(barcode) = ? AND id != ?').get(cleanCode, photoId);
            if (collision) {
              return sendError(res, 400, 'Este código de barras já está vinculado a outra variação.');
            }
            nextBarcode = cleanCode;
          }
        }
        if (!nextBarcode) {
          nextBarcode = generateUniqueBarcodeForPhoto(photoId);
        }

        db.prepare(`
          UPDATE model_photos
          SET color = ?, cut_type = ?, url = ?, is_primary = ?, cost_price = ?, barcode = ?
          WHERE id = ?
        `).run(color, cutType, photoUrl, isPrimary, costPrice, nextBarcode, photoId);

        const updated = db.prepare('SELECT * FROM model_photos WHERE id = ?').get(photoId);
        return sendJSON(res, 200, updated);
      }
      if (method === 'DELETE') {
        db.prepare('DELETE FROM model_photos WHERE id = ?').run(photoId);
        return sendJSON(res, 200, { success: true });
      }
    }

    // ==========================================
    // 3.5 ESTOQUE & CÓDIGOS DE BARRAS
    // ==========================================
    if (pathname === '/api/stock' && method === 'GET') {
      backfillVariationBarcodes();
      const search = String(parsedUrl.query.search || '').trim().toLowerCase();
      const category = normalizeModelCategory(parsedUrl.query.category);
      const stockFilter = String(parsedUrl.query.stock_filter || 'all').trim();

      let sql = `
        SELECT
          mp.id AS photo_id,
          mp.model_id,
          m.name AS model_name,
          m.brand,
          m.category,
          COALESCE(m.pairs_per_grade, 12) AS pairs_per_grade,
          COALESCE(m.is_special_grade, 0) AS is_special_grade,
          m.special_grade_notes,
          m.last_purchase_price,
          mp.color,
          mp.cut_type,
          mp.url,
          mp.is_primary,
          mp.cost_price,
          mp.barcode,
          COALESCE(mp.stock_boxes, 0) AS stock_boxes,
          (COALESCE(mp.stock_boxes, 0) * COALESCE(m.pairs_per_grade, 12)) AS total_pairs
        FROM model_photos mp
        JOIN models m ON mp.model_id = m.id
        WHERE 1=1
      `;
      const params = [];

      if (category) {
        sql += ' AND m.category = ?';
        params.push(category);
      }
      if (stockFilter === 'in_stock') {
        sql += ' AND COALESCE(mp.stock_boxes, 0) > 0';
      } else if (stockFilter === 'zero') {
        sql += ' AND COALESCE(mp.stock_boxes, 0) <= 0';
      }
      if (search) {
        sql += ' AND (LOWER(m.name) LIKE ? OR LOWER(COALESCE(m.brand, \'\')) LIKE ? OR LOWER(COALESCE(mp.color, \'\')) LIKE ? OR LOWER(COALESCE(mp.barcode, \'\')) LIKE ?)';
        const like = `%${search}%`;
        params.push(like, like, like, like);
      }
      sql += ' ORDER BY m.name ASC, mp.is_primary DESC, mp.color ASC, mp.id ASC';

      const items = db.prepare(sql).all(...params);
      const totalsRow = db.prepare(`
        SELECT
          COUNT(*) AS total_variations,
          COALESCE(SUM(COALESCE(mp.stock_boxes, 0)), 0) AS total_boxes,
          COALESCE(SUM(COALESCE(mp.stock_boxes, 0) * COALESCE(m.pairs_per_grade, 12)), 0) AS total_pairs,
          COALESCE(SUM(CASE WHEN COALESCE(mp.stock_boxes, 0) <= 0 THEN 1 ELSE 0 END), 0) AS zero_stock_count
        FROM model_photos mp
        JOIN models m ON mp.model_id = m.id
      `).get();

      const autoDeduct = db.prepare("SELECT value FROM settings WHERE key = 'auto_deduct_stock_on_dispatch'").get()?.value === '1';

      const movements = db.prepare(`
        SELECT
          sm.*,
          mp.color,
          mp.barcode,
          mp.cut_type,
          m.name AS model_name,
          m.brand AS model_brand,
          u.display_name AS user_name
        FROM stock_movements sm
        LEFT JOIN model_photos mp ON sm.photo_id = mp.id
        LEFT JOIN models m ON sm.model_id = m.id
        LEFT JOIN users u ON sm.user_id = u.id
        ORDER BY sm.id DESC
        LIMIT 30
      `).all();

      return sendJSON(res, 200, {
        summary: {
          ...totalsRow,
          auto_deduct_stock_on_dispatch: autoDeduct
        },
        items,
        movements
      });
    }

    const stockScanMatch = pathname.match(/^\/api\/stock\/scan\/(.+)$/);
    if (stockScanMatch && method === 'GET') {
      backfillVariationBarcodes();
      const code = decodeURIComponent(stockScanMatch[1] || '').trim().toUpperCase();
      if (!code) {
        return sendError(res, 400, 'Código de barras não informado.');
      }
      const item = db.prepare(`
        SELECT
          mp.id AS photo_id,
          mp.model_id,
          m.name AS model_name,
          m.brand,
          m.category,
          COALESCE(m.pairs_per_grade, 12) AS pairs_per_grade,
          COALESCE(m.is_special_grade, 0) AS is_special_grade,
          m.special_grade_notes,
          mp.color,
          mp.cut_type,
          mp.url,
          mp.barcode,
          COALESCE(mp.stock_boxes, 0) AS stock_boxes
        FROM model_photos mp
        JOIN models m ON mp.model_id = m.id
        WHERE UPPER(TRIM(mp.barcode)) = ?
        LIMIT 1
      `).get(code);

      if (!item) {
        return sendError(res, 404, `Nenhum produto encontrado com o código "${code}".`);
      }
      return sendJSON(res, 200, item);
    }

    if (pathname === '/api/stock/movements' && method === 'POST') {
      const body = await parseBody(req);
      let targetPhotoId = body.photo_id ? Number(body.photo_id) : null;
      if (!targetPhotoId && body.barcode) {
        const cleanCode = String(body.barcode).trim().toUpperCase();
        const found = db.prepare('SELECT id FROM model_photos WHERE UPPER(TRIM(barcode)) = ?').get(cleanCode);
        if (!found) {
          return sendError(res, 404, `Código de barras "${cleanCode}" não encontrado no catálogo.`);
        }
        targetPhotoId = found.id;
      }
      if (!targetPhotoId) {
        return sendError(res, 400, 'Informe o produto ou leia um código de barras válido.');
      }
      const movementType = ['entrada', 'saida', 'ajuste'].includes(body.movement_type) ? body.movement_type : 'entrada';
      const qty = body.quantity_boxes !== undefined ? Number(body.quantity_boxes) : 1;

      try {
        const result = applyStockMovement({
          photoId: targetPhotoId,
          movementType,
          quantityBoxes: qty,
          userId: currentUser.id,
          notes: body.notes ? String(body.notes).trim() : ''
        });
        return sendJSON(res, 201, { success: true, ...result });
      } catch (err) {
        return sendError(res, 400, err.message || 'Erro ao movimentar estoque.');
      }
    }

    const stockBarcodeMatch = pathname.match(/^\/api\/stock\/barcode\/(\d+)$/);
    if (stockBarcodeMatch && method === 'PUT') {
      const photoId = Number(stockBarcodeMatch[1]);
      const current = db.prepare('SELECT * FROM model_photos WHERE id = ?').get(photoId);
      if (!current) return sendError(res, 404, 'Variação não encontrada.');
      const body = await parseBody(req);
      let nextBarcode = '';
      if (body.auto) {
        nextBarcode = generateUniqueBarcodeForPhoto(photoId);
      } else {
        nextBarcode = String(body.barcode || '').trim().toUpperCase().replace(/\s+/g, '');
        if (!nextBarcode) {
          return sendError(res, 400, 'Código de barras inválido.');
        }
        const collision = db.prepare('SELECT id FROM model_photos WHERE UPPER(TRIM(barcode)) = ? AND id != ?').get(nextBarcode, photoId);
        if (collision) {
          return sendError(res, 400, 'Este código de barras já pertence a outra variação.');
        }
      }
      db.prepare('UPDATE model_photos SET barcode = ? WHERE id = ?').run(nextBarcode, photoId);
      return sendJSON(res, 200, { success: true, photo_id: photoId, barcode: nextBarcode });
    }

    // 4. Orders & Dispatch
    if (pathname === '/api/orders' && method === 'GET') {
      const friday = parsedUrl.query.dispatch_friday;
      const isPaid = parsedUrl.query.is_paid;
      const isDispatched = parsedUrl.query.is_dispatched;
      const listGenerated = parsedUrl.query.list_generated;
      const labelGenerated = parsedUrl.query.label_generated;
      const customerId = parsedUrl.query.customer_id;

      let sql = `
        SELECT 
          o.*,
          c.name AS customer_name,
          c.phone AS customer_phone,
          c.photo_url AS customer_photo
        FROM orders o
        JOIN contacts c ON o.customer_id = c.id
        WHERE o.user_id = ?
      `;
      const params = [currentUser.id];

      if (friday) {
        sql += ' AND o.dispatch_friday = ?';
        params.push(friday);
      }
      if (isPaid !== undefined && isPaid !== '') {
        sql += ' AND o.is_paid = ?';
        params.push(Number(isPaid));
      }
      if (isDispatched !== undefined && isDispatched !== '') {
        sql += ' AND o.is_dispatched = ?';
        params.push(Number(isDispatched));
      }
      if (listGenerated !== undefined && listGenerated !== '') {
        sql += ' AND COALESCE(o.list_generated, 0) = ?';
        params.push(Number(listGenerated));
      }
      if (labelGenerated !== undefined && labelGenerated !== '') {
        sql += ' AND COALESCE(o.label_generated, 0) = ?';
        params.push(Number(labelGenerated));
      }
      if (customerId) {
        sql += ' AND o.customer_id = ?';
        params.push(Number(customerId));
      }

      sql += ' ORDER BY o.dispatch_friday DESC, o.id DESC';
      const orders = db.prepare(sql).all(...params);
      const enriched = orders.map(ord => enrichOrderDetails(ord, false));

      return sendJSON(res, 200, enriched);
    }

    // Get Single Order Details
    const singleOrderMatch = pathname.match(/^\/api\/orders\/(\d+)$/);
    if (singleOrderMatch && method === 'GET') {
      const orderId = Number(singleOrderMatch[1]);
      const order = db.prepare(`
        SELECT o.*, c.name AS customer_name, c.phone AS customer_phone
        FROM orders o
        JOIN contacts c ON o.customer_id = c.id
        WHERE o.id = ? AND o.user_id = ?
      `).get(orderId, currentUser.id);

      if (!order) {
        return sendError(res, 404, 'Pedido não encontrado');
      }

      return sendJSON(res, 200, enrichOrderDetails(order, true));
    }

    // Create Order (Supports past retro orders, dispatched status, and paid status)
    if (pathname === '/api/orders' && method === 'POST') {
      const body = await parseBody(req);
      if (!body.customer_id) {
        return sendError(res, 400, 'Cliente é obrigatório');
      }
      if (!body.items || !Array.isArray(body.items) || body.items.length === 0) {
        return sendError(res, 400, 'Pelo menos um item deve ser adicionado ao pedido');
      }

      const dispatchFriday = body.dispatch_friday || getNextFriday();
      const orderDate = body.order_date || new Date().toISOString().split('T')[0];
      const isPartial = body.payment_status === 'partial' || (Number(body.paid_amount) > 0 && body.payment_status !== '1' && body.payment_status !== '0');
      let isPaid = Number(body.is_paid) ? 1 : 0;
      if (body.payment_status === '1') isPaid = 1;
      if (body.payment_status === '0') isPaid = 0;
      if (isPartial) isPaid = 0;
      const todayStr = new Date().toISOString().split('T')[0];
      
      // If dispatch_friday is in the past and is_dispatched wasn't passed, default to dispatched (1)
      const isDispatched = body.is_dispatched !== undefined 
        ? (Number(body.is_dispatched) ? 1 : 0)
        : (dispatchFriday < todayStr ? 1 : 0);
      
      const notes = body.notes || '';

      // Calculate totals with cost & profit (standard 12 pairs per box or custom pairs_per_grade)
      let totalAmount = 0;
      let totalCost = 0;
      let totalBoxes = 0;
      let totalPairs = 0;

      const processedItems = body.items.map(item => {
        const qty = Math.max(1, Number(item.quantity) || 1);
        const price = Number(item.unit_price) || 0;
        let cost = Number(item.cost_price);
        let pairsPerGrade = Number(item.pairs_per_grade);
        let gradeNotes = (item.grade_notes || '').trim();

        let mod = null;
        if (item.model_id) {
          mod = db.prepare('SELECT last_purchase_price, is_special_grade, special_grade_notes, pairs_per_grade FROM models WHERE id = ?').get(Number(item.model_id));
        }

        // Auto-fetch cost from model if not given
        if ((isNaN(cost) || cost === 0) && mod) {
          cost = Number(mod.last_purchase_price) || 0;
        }
        if (isNaN(cost)) cost = 0;

        if ((!pairsPerGrade || pairsPerGrade <= 0) && mod) {
          pairsPerGrade = Number(mod.pairs_per_grade) || 12;
          if (!gradeNotes && mod.special_grade_notes) gradeNotes = mod.special_grade_notes;
        }
        if (!pairsPerGrade || pairsPerGrade <= 0) pairsPerGrade = 12;

        const itemPairs = qty * pairsPerGrade;
        const itemTotalPrice = itemPairs * price;
        const itemTotalCost = itemPairs * cost;

        totalBoxes += qty;
        totalPairs += itemPairs;
        totalAmount += itemTotalPrice;
        totalCost += itemTotalCost;

        return {
          model_id: item.model_id ? Number(item.model_id) : null,
          model_name: (item.model_name || 'Sem Modelo').trim(),
          color: (item.color || 'Padrão').trim(),
          cut_type: item.cut_type || 'baixa',
          quantity: qty,
          pairs_per_grade: pairsPerGrade,
          total_pairs: itemPairs,
          cost_price: cost,
          unit_price: price,
          total_price: itemTotalPrice,
          grade_notes: gradeNotes
        };
      });

      const discount = Math.max(0, Number(body.discount) || 0);
      const rawTotalAmount = totalAmount;
      const finalTotalAmount = Math.max(0, rawTotalAmount - discount);
      const totalProfit = finalTotalAmount - totalCost;

      const insertOrder = db.prepare(`
        INSERT INTO orders (customer_id, user_id, dispatch_friday, order_date, total_amount, total_boxes, total_pairs, is_paid, is_dispatched, total_cost, total_profit, notes, discount)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);

      const resOrd = insertOrder.run(
        Number(body.customer_id),
        currentUser.id,
        dispatchFriday,
        orderDate,
        finalTotalAmount,
        totalBoxes,
        totalPairs,
        isPaid,
        isDispatched,
        totalCost,
        totalProfit,
        notes,
        discount
      );
      const orderId = resOrd.lastInsertRowid;

      const insertItem = db.prepare(`
        INSERT INTO order_items (order_id, model_id, model_name, color, cut_type, quantity, pairs_per_grade, total_pairs, cost_price, unit_price, total_price, grade_notes)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);

      processedItems.forEach(item => {
        insertItem.run(
          orderId,
          item.model_id,
          item.model_name,
          item.color,
          item.cut_type,
          item.quantity,
          item.pairs_per_grade,
          item.total_pairs,
          item.cost_price,
          item.unit_price,
          item.total_price,
          item.grade_notes
        );
      });

      if (isPartial) {
        const paidVal = Math.min(finalTotalAmount, Math.max(0, Number(body.paid_amount) || 0));
        if (paidVal > 0) {
          recordOrderPayment(orderId, {
            amount: paidVal,
            payment_date: orderDate,
            payment_method: 'Pix',
            notes: 'Quitação parcial / Entrada'
          });
        }
      }

      const created = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId);
      if (created && created.is_dispatched === 1) {
        applyOrderDispatchStockDeduction(orderId, currentUser.id);
      }
      const items = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(orderId);
      const paySummary = getOrderPaymentSummary(orderId);
      return sendJSON(res, 201, {
        ...db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId),
        paid_amount: paySummary ? paySummary.paid_amount : (created.is_paid === 1 ? created.total_amount : 0),
        remaining_amount: paySummary ? paySummary.remaining_amount : (created.is_paid === 1 ? 0 : created.total_amount),
        payment_status: paySummary ? paySummary.status : (created.is_paid === 1 ? 'paid' : 'unpaid'),
        payments_count: paySummary?.payments?.length || 0,
        items
      });
    }

    // Update / Edit Order
    if (singleOrderMatch && method === 'PUT') {
      const orderId = Number(singleOrderMatch[1]);
      const ownedOrder = db.prepare('SELECT id FROM orders WHERE id = ? AND user_id = ?').get(orderId, currentUser.id);
      if (!ownedOrder) {
        return sendError(res, 404, 'Pedido não encontrado');
      }
      const body = await parseBody(req);
      if (!body.customer_id) {
        return sendError(res, 400, 'Cliente é obrigatório');
      }

      const dispatchFriday = body.dispatch_friday || getNextFriday();
      const orderDate = body.order_date || new Date().toISOString().split('T')[0];
      let isPaid = Number(body.is_paid) ? 1 : 0;
      const paymentStatus = body.payment_status;
      const isPartial = paymentStatus === 'partial' || (Number(body.paid_amount) > 0 && paymentStatus !== '1' && paymentStatus !== '0');
      if (paymentStatus === '1') isPaid = 1;
      if (paymentStatus === '0') isPaid = 0;
      if (isPartial) isPaid = 0;
      const isDispatched = Number(body.is_dispatched) ? 1 : 0;
      const notes = body.notes || '';

      const items = Array.isArray(body.items) && body.items.length > 0 ? body.items : null;

      if (items) {
        let totalAmount = 0;
        let totalCost = 0;
        let totalBoxes = 0;
        let totalPairs = 0;

        const processedItems = items.map(item => {
          const qty = Math.max(1, Number(item.quantity) || 1);
          const price = Number(item.unit_price) || 0;
          let cost = Number(item.cost_price);
          let pairsPerGrade = Number(item.pairs_per_grade);
          let gradeNotes = (item.grade_notes || '').trim();

          let mod = null;
          if (item.model_id) {
            mod = db.prepare('SELECT last_purchase_price, is_special_grade, special_grade_notes, pairs_per_grade FROM models WHERE id = ?').get(Number(item.model_id));
          }

          if ((isNaN(cost) || cost === 0) && mod) {
            cost = Number(mod.last_purchase_price) || 0;
          }
          if (isNaN(cost)) cost = 0;

          if ((!pairsPerGrade || pairsPerGrade <= 0) && mod) {
            pairsPerGrade = Number(mod.pairs_per_grade) || 12;
            if (!gradeNotes && mod.special_grade_notes) gradeNotes = mod.special_grade_notes;
          }
          if (!pairsPerGrade || pairsPerGrade <= 0) pairsPerGrade = 12;

          const itemPairs = qty * pairsPerGrade;
          const itemTotalPrice = itemPairs * price;
          const itemTotalCost = itemPairs * cost;

          totalBoxes += qty;
          totalPairs += itemPairs;
          totalAmount += itemTotalPrice;
          totalCost += itemTotalCost;

          return {
            model_id: item.model_id ? Number(item.model_id) : null,
            model_name: (item.model_name || 'Sem Modelo').trim(),
            color: (item.color || 'Padrão').trim(),
            cut_type: item.cut_type || 'baixa',
            quantity: qty,
            pairs_per_grade: pairsPerGrade,
            total_pairs: itemPairs,
            cost_price: cost,
            unit_price: price,
            total_price: itemTotalPrice,
            grade_notes: gradeNotes
          };
        });

        const discount = Math.max(0, Number(body.discount) || 0);
        const rawTotalAmount = totalAmount;
        const finalTotalAmount = Math.max(0, rawTotalAmount - discount);
        const totalProfit = finalTotalAmount - totalCost;

        // Delete old items and insert updated items
        db.prepare('DELETE FROM order_items WHERE order_id = ?').run(orderId);

        const insertItem = db.prepare(`
          INSERT INTO order_items (order_id, model_id, model_name, color, cut_type, quantity, pairs_per_grade, total_pairs, cost_price, unit_price, total_price, grade_notes)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `);

        processedItems.forEach(item => {
          insertItem.run(
            orderId,
            item.model_id,
            item.model_name,
            item.color,
            item.cut_type,
            item.quantity,
            item.pairs_per_grade,
            item.total_pairs,
            item.cost_price,
            item.unit_price,
            item.total_price,
            item.grade_notes
          );
        });

        db.prepare(`
          UPDATE orders
          SET customer_id = ?, dispatch_friday = ?, order_date = ?, total_amount = ?, total_boxes = ?, total_pairs = ?, is_paid = ?, is_dispatched = ?, total_cost = ?, total_profit = ?, notes = ?, discount = ?
          WHERE id = ?
        `).run(Number(body.customer_id), dispatchFriday, orderDate, finalTotalAmount, totalBoxes, totalPairs, isPaid, isDispatched, totalCost, totalProfit, notes, discount, orderId);

      } else {
        // Just update header info
        const existingOrd = db.prepare('SELECT total_cost, discount FROM orders WHERE id = ?').get(orderId);
        const discount = body.discount !== undefined ? Math.max(0, Number(body.discount) || 0) : (existingOrd ? Number(existingOrd.discount) || 0 : 0);
        const currentItems = db.prepare('SELECT SUM(total_price) as sum_price FROM order_items WHERE order_id = ?').get(orderId);
        const rawAmount = currentItems ? Number(currentItems.sum_price) || 0 : 0;
        const finalTotalAmount = Math.max(0, rawAmount - discount);
        const totalCost = existingOrd ? Number(existingOrd.total_cost) || 0 : 0;
        const totalProfit = finalTotalAmount - totalCost;

        db.prepare(`
          UPDATE orders
          SET customer_id = ?, dispatch_friday = ?, order_date = ?, total_amount = ?, total_profit = ?, is_paid = ?, is_dispatched = ?, notes = ?, discount = ?
          WHERE id = ?
        `).run(Number(body.customer_id), dispatchFriday, orderDate, finalTotalAmount, totalProfit, isPaid, isDispatched, notes, discount, orderId);
      }

      if (paymentStatus !== undefined || body.paid_amount !== undefined) {
        if (paymentStatus === '0') {
          db.prepare('DELETE FROM order_payments WHERE order_id = ?').run(orderId);
          db.prepare('UPDATE orders SET is_paid = 0 WHERE id = ?').run(orderId);
        } else if (paymentStatus === '1') {
          db.prepare('DELETE FROM order_payments WHERE order_id = ?').run(orderId);
          db.prepare('UPDATE orders SET is_paid = 1 WHERE id = ?').run(orderId);
        } else if (isPartial) {
          const effectiveTotal = db.prepare('SELECT total_amount FROM orders WHERE id = ?').get(orderId)?.total_amount || 0;
          const paidVal = Math.min(effectiveTotal, Math.max(0, Number(body.paid_amount) || 0));
          db.prepare('DELETE FROM order_payments WHERE order_id = ?').run(orderId);
          if (paidVal > 0) {
            recordOrderPayment(orderId, {
              amount: paidVal,
              payment_date: orderDate,
              payment_method: 'Pix',
              notes: 'Quitação parcial / Entrada'
            });
          }
        }
      }

      if (isDispatched === 1) {
        applyOrderDispatchStockDeduction(orderId, currentUser.id);
      }

      const updated = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId);
      const updatedItems = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(orderId);
      const paySummary = getOrderPaymentSummary(orderId);
      return sendJSON(res, 200, {
        ...updated,
        paid_amount: paySummary ? paySummary.paid_amount : (updated.is_paid === 1 ? updated.total_amount : 0),
        remaining_amount: paySummary ? paySummary.remaining_amount : (updated.is_paid === 1 ? 0 : updated.total_amount),
        payment_status: paySummary ? paySummary.status : (updated.is_paid === 1 ? 'paid' : 'unpaid'),
        payments_count: paySummary?.payments?.length || 0,
        payments: paySummary?.payments || [],
        items: updatedItems
      });
    }

    // Toggle Payment Status
    const togglePaidMatch = pathname.match(/^\/api\/orders\/(\d+)\/toggle-paid$/);
    if (togglePaidMatch && method === 'PATCH') {
      const orderId = Number(togglePaidMatch[1]);
      const current = db.prepare('SELECT is_paid FROM orders WHERE id = ? AND user_id = ?').get(orderId, currentUser.id);
      if (!current) {
        return sendError(res, 404, 'Pedido não encontrado');
      }
      const newStatus = current.is_paid === 1 ? 0 : 1;
      db.prepare('UPDATE orders SET is_paid = ? WHERE id = ? AND user_id = ?').run(newStatus, orderId, currentUser.id);
      if (newStatus === 0) {
        db.prepare('DELETE FROM order_payments WHERE order_id = ?').run(orderId);
      }
      return sendJSON(res, 200, { success: true, is_paid: newStatus });
    }

    // 4.1 Order Payments (Depósitos Parciais e Comprovantes)
    const orderPaymentsMatch = pathname.match(/^\/api\/orders\/(\d+)\/payments$/);
    if (orderPaymentsMatch) {
      const orderId = Number(orderPaymentsMatch[1]);
      const owned = db.prepare('SELECT id FROM orders WHERE id = ? AND user_id = ?').get(orderId, currentUser.id);
      if (!owned) return sendError(res, 404, 'Pedido não encontrado');
      if (method === 'GET') {
        const summary = getOrderPaymentSummary(orderId);
        if (!summary) return sendError(res, 404, 'Pedido não encontrado');
        return sendJSON(res, 200, summary);
      }
      if (method === 'POST') {
        const body = await parseBody(req);
        if (!body.amount || isNaN(Number(body.amount)) || Number(body.amount) <= 0) {
          return sendError(res, 400, 'Valor do depósito deve ser maior que zero');
        }
        let receiptUrl = null;
        if (body.receipt_data) {
          receiptUrl = saveBase64Image(body.receipt_data, body.receipt_filename || body.filename || `comprovante_ped_${orderId}`);
        }
        try {
          const result = recordOrderPayment(orderId, {
            amount: Number(body.amount),
            payment_date: body.payment_date,
            payment_method: body.payment_method || 'Pix',
            notes: body.notes || '',
            receipt_url: receiptUrl
          });
          return sendJSON(res, 201, { success: true, ...result });
        } catch (err) {
          return sendError(res, 400, err.message || 'Erro ao registrar pagamento');
        }
      }
    }

    const singlePaymentDeleteMatch = pathname.match(/^\/api\/payments\/(\d+)$/);
    if (singlePaymentDeleteMatch && method === 'DELETE') {
      const paymentId = Number(singlePaymentDeleteMatch[1]);
      const ownedPay = db.prepare(`
        SELECT op.id
        FROM order_payments op
        JOIN orders o ON op.order_id = o.id
        WHERE op.id = ? AND o.user_id = ?
      `).get(paymentId, currentUser.id);
      if (!ownedPay) return sendError(res, 404, 'Pagamento não encontrado');
      const summary = deleteOrderPayment(paymentId);
      if (!summary) return sendError(res, 404, 'Pagamento não encontrado');
      return sendJSON(res, 200, { success: true, summary });
    }

    // Toggle Dispatched Status
    const toggleDispatchedMatch = pathname.match(/^\/api\/orders\/(\d+)\/toggle-dispatched$/);
    if (toggleDispatchedMatch && method === 'PATCH') {
      const orderId = Number(toggleDispatchedMatch[1]);
      const current = db.prepare('SELECT is_dispatched FROM orders WHERE id = ? AND user_id = ?').get(orderId, currentUser.id);
      if (!current) {
        return sendError(res, 404, 'Pedido não encontrado');
      }
      const newStatus = current.is_dispatched === 1 ? 0 : 1;
      db.prepare('UPDATE orders SET is_dispatched = ? WHERE id = ? AND user_id = ?').run(newStatus, orderId, currentUser.id);
      let stockDeduction = null;
      if (newStatus === 1) {
        stockDeduction = applyOrderDispatchStockDeduction(orderId, currentUser.id);
      }
      return sendJSON(res, 200, { success: true, is_dispatched: newStatus, stock_deduction: stockDeduction });
    }

    // Update or Toggle List / Zebra Label Generated Status
    const flagStatusMatch = pathname.match(/^\/api\/orders\/(\d+)\/(list-status|label-status)$/);
    if (flagStatusMatch && method === 'PATCH') {
      const orderId = Number(flagStatusMatch[1]);
      const col = flagStatusMatch[2] === 'label-status' ? 'label_generated' : 'list_generated';
      const current = db.prepare(`SELECT COALESCE(${col}, 0) AS val FROM orders WHERE id = ? AND user_id = ?`).get(orderId, currentUser.id);
      if (!current) {
        return sendError(res, 404, 'Pedido não encontrado');
      }
      const body = await parseBody(req);
      const explicitVal = body[col];
      const newStatus = explicitVal !== undefined
        ? (Number(explicitVal) ? 1 : 0)
        : (current.val === 1 ? 0 : 1);
      db.prepare(`UPDATE orders SET ${col} = ? WHERE id = ? AND user_id = ?`).run(newStatus, orderId, currentUser.id);
      return sendJSON(res, 200, { success: true, id: orderId, [col]: newStatus });
    }

    // Delete order
    if (singleOrderMatch && method === 'DELETE') {
      const orderId = Number(singleOrderMatch[1]);
      const delRes = db.prepare('DELETE FROM orders WHERE id = ? AND user_id = ?').run(orderId, currentUser.id);
      if (!delRes.changes) return sendError(res, 404, 'Pedido não encontrado');
      return sendJSON(res, 200, { success: true });
    }

    // 5. Tree List Generator for an Order (Format matches user's photo!)
    const orderListMatch = pathname.match(/^\/api\/orders\/(\d+)\/tree-list$/);
    if (orderListMatch && method === 'GET') {
      const orderId = Number(orderListMatch[1]);
      const order = db.prepare(`
        SELECT o.*, c.name AS customer_name, c.phone AS customer_phone
        FROM orders o
        JOIN contacts c ON o.customer_id = c.id
        WHERE o.id = ? AND o.user_id = ?
      `).get(orderId, currentUser.id);

      if (!order) {
        return sendError(res, 404, 'Pedido não encontrado');
      }

      const items = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(orderId);
      const pixKey = db.prepare("SELECT value FROM settings WHERE key = 'pix_key'").get()?.value || 'xxxxxxxxxxxx';
      const pixName = db.prepare("SELECT value FROM settings WHERE key = 'pix_name'").get()?.value || 'xxxxxxxxxxxx';

      const formattedTree = buildTreeSummary({
        items,
        pixKey,
        pixName,
        customerName: order.customer_name,
        discount: order.discount || 0
      });

      return sendJSON(res, 200, {
        orderId,
        customer: {
          name: order.customer_name,
          phone: order.customer_phone
        },
        pixKey,
        pixName,
        formattedText: formattedTree
      });
    }

    // Custom List Generator (Live builder)
    if (pathname === '/api/generate-custom-list' && method === 'POST') {
      const body = await parseBody(req);
      const items = body.items || [];
      const pixKey = body.pixKey || db.prepare("SELECT value FROM settings WHERE key = 'pix_key'").get()?.value || 'xxxxxxxxxxxx';
      const pixName = body.pixName || db.prepare("SELECT value FROM settings WHERE key = 'pix_name'").get()?.value || 'xxxxxxxxxxxx';

      const formattedText = buildTreeSummary({
        items,
        pixKey,
        pixName,
        customerName: body.customerName,
        discount: body.discount || 0
      });

      return sendJSON(res, 200, { formattedText });
    }

    // 6. Base64 Upload & Automatic Photo Categorization by Model
    if (pathname === '/api/upload' && method === 'POST') {
      const body = await parseBody(req);
      if (!body.data) {
        return sendError(res, 400, 'Dados da imagem não fornecidos');
      }

      // Extract base64
      const matches = body.data.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
      let buffer;
      let ext = '.png';

      if (matches && matches.length === 3) {
        const mime = matches[1];
        if (mime === 'image/jpeg') ext = '.jpg';
        else if (mime === 'image/png') ext = '.png';
        else if (mime === 'image/webp') ext = '.webp';
        buffer = Buffer.from(matches[2], 'base64');
      } else {
        buffer = Buffer.from(body.data, 'base64');
      }

      const cleanFileName = (body.filename || 'foto')
        .replace(/[^a-zA-Z0-9_\-\.]/g, '_')
        .replace(/\.[^/.]+$/, '');
      const uniqueName = `${Date.now()}_${cleanFileName}${ext}`;
      const filePath = path.join(UPLOADS_DIR, uniqueName);

      fs.writeFileSync(filePath, buffer);
      const publicUrl = `/uploads/${uniqueName}`;

      // If model_id is provided, automatically link to model photos!
      if (body.model_id) {
        const modelId = Number(body.model_id);
        const color = (body.color || 'Padrão').trim();
        const cutType = (body.cut_type || 'baixa').trim();
        const isPrimary = body.is_primary ? 1 : 0;

        const upPhoto = db.prepare(`
          INSERT INTO model_photos (model_id, color, cut_type, url, is_primary)
          VALUES (?, ?, ?, ?, ?)
        `).run(modelId, color, cutType, publicUrl, isPrimary);
        const pId = upPhoto.lastInsertRowid;
        db.prepare('UPDATE model_photos SET barcode = ? WHERE id = ?').run(generateUniqueBarcodeForPhoto(pId), pId);
      }

      // If contact_id is provided, update avatar
      if (body.contact_id) {
        db.prepare('UPDATE contacts SET photo_url = ? WHERE id = ?').run(publicUrl, Number(body.contact_id));
      }

      return sendJSON(res, 201, {
        success: true,
        url: publicUrl,
        filename: uniqueName
      });
    }

    // 7. Settings
    if (pathname === '/api/settings' && method === 'GET') {
      const rows = db.prepare('SELECT key, value FROM settings').all();
      const settings = {};
      rows.forEach(r => { settings[r.key] = r.value; });
      return sendJSON(res, 200, settings);
    }

    if (pathname === '/api/settings' && method === 'POST') {
      const body = await parseBody(req);
      const upsert = db.prepare(`
        INSERT INTO settings (key, value)
        VALUES (?, ?)
        ON CONFLICT(key) DO UPDATE SET value = excluded.value
      `);

      Object.entries(body).forEach(([k, v]) => {
        upsert.run(k, String(v));
      });

      return sendJSON(res, 200, { success: true });
    }

    // 8. Friday Dispatches List
    if (pathname === '/api/fridays' && method === 'GET') {
      const rows = db.prepare(`
        SELECT 
          dispatch_friday,
          COUNT(*) AS total_orders,
          SUM(total_boxes) AS total_boxes,
          SUM(total_pairs) AS total_pairs,
          SUM(total_amount) AS total_amount,
          SUM(total_cost) AS total_cost,
          SUM(total_profit) AS total_profit,
          SUM(CASE WHEN is_paid = 1 THEN total_amount ELSE 0 END) AS paid_amount,
          SUM(CASE WHEN is_paid = 0 THEN total_amount ELSE 0 END) AS unpaid_amount,
          SUM(CASE WHEN is_dispatched = 1 THEN 1 ELSE 0 END) AS dispatched_orders,
          SUM(CASE WHEN is_dispatched = 0 THEN 1 ELSE 0 END) AS awaiting_orders
        FROM orders
        WHERE user_id = ?
        GROUP BY dispatch_friday
        ORDER BY dispatch_friday DESC
      `).all(currentUser.id);

      return sendJSON(res, 200, {
        upcomingFriday: getNextFriday(),
        lastFriday: getPastFriday(1),
        history: rows
      });
    }

    // ==========================================
    // 9. BACKUP & RESTAURAÇÃO (1-CLIQUE)
    // ==========================================
    if (pathname === '/api/backup/download' && method === 'GET') {
      checkpointDatabase();
      if (!fs.existsSync(DB_PATH)) {
        return sendError(res, 404, 'Arquivo de banco de dados não encontrado');
      }

      const now = new Date();
      const pad = n => String(n).padStart(2, '0');
      const year = now.getFullYear();
      const month = pad(now.getMonth() + 1);
      const day = pad(now.getDate());
      const hours = pad(now.getHours());
      const mins = pad(now.getMinutes());
      const filename = `backup-calcados-${year}-${month}-${day}_${hours}h${mins}.db`;

      const stat = fs.statSync(DB_PATH);
      res.writeHead(200, {
        'Content-Type': 'application/x-sqlite3',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Content-Length': stat.size,
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0'
      });
      return fs.createReadStream(DB_PATH).pipe(res);
    }

    if (pathname === '/api/backup/info' && method === 'GET') {
      const stats = getDatabaseStats();
      return sendJSON(res, 200, { success: true, stats });
    }

    if (pathname === '/api/backup/restore' && method === 'POST') {
      const body = await parseBody(req);
      if (!body.data) {
        return sendError(res, 400, 'Arquivo de backup não fornecido');
      }

      let buffer;
      const matches = body.data.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
      if (matches && matches.length === 3) {
        buffer = Buffer.from(matches[2], 'base64');
      } else {
        buffer = Buffer.from(body.data, 'base64');
      }

      try {
        const stats = restoreDatabase(buffer);
        return sendJSON(res, 200, {
          success: true,
          message: 'Banco de dados restaurado com sucesso!',
          stats
        });
      } catch (err) {
        console.error('Erro ao restaurar banco:', err);
        return sendError(res, 400, err.message || 'Falha ao restaurar banco de dados');
      }
    }

    // ==========================================
    // STATIC FILE SERVING & ERROR PAGES (404 / 500)
    // ==========================================
    const escapeHtmlServer = (str) => String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

    const renderErrorHtmlPage = (statusCode, title, message, detail = '') => `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${statusCode} · SneakerFlow</title>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <style>
    body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #f8fafc; color: #0f172a; min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 24px; }
    .card { width: 100%; max-width: 440px; background: #fff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 32px; box-shadow: 0 10px 25px -10px rgba(15, 23, 42, 0.12); text-align: center; }
    .badge { display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 9999px; font-size: 12px; font-weight: 700; background: ${statusCode === 500 ? '#fff1f2' : '#f1f5f9'}; color: ${statusCode === 500 ? '#be123c' : '#0f172a'}; border: 1px solid ${statusCode === 500 ? '#fecdd3' : '#cbd5e1'}; }
    h1 { font-size: 20px; margin: 14px 0 8px; font-weight: 700; color: #0f172a; }
    p { font-size: 13px; color: #64748b; line-height: 1.6; margin: 0 0 20px; }
    .detail { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 11px; color: #475569; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 8px 10px; margin-bottom: 20px; word-break: break-all; }
    a.btn { display: inline-block; padding: 10px 18px; border-radius: 8px; background: #0f172a; color: #fff; font-size: 13px; font-weight: 600; text-decoration: none; }
    a.btn:hover { background: #1e293b; }
  </style>
</head>
<body>
  <div class="card">
    <span class="badge">Erro ${statusCode} · SneakerFlow</span>
    <h1>${escapeHtmlServer(title)}</h1>
    <p>${escapeHtmlServer(message)}</p>
    ${detail ? `<div class="detail">${escapeHtmlServer(detail)}</div>` : ''}
    <a class="btn" href="/">Voltar para o SneakerFlow</a>
  </div>
</body>
</html>`;

    const isHtmlBrowserRequest = () => {
      const accept = String(req.headers.accept || '');
      return !pathname.startsWith('/api/') && accept.includes('text/html');
    };

    if (method === 'GET' && !pathname.startsWith('/api/')) {
      let relativePath = (pathname === '/' || pathname === '/index.html') ? 'index.html' : pathname;
      if (relativePath.startsWith('/')) {
        relativePath = relativePath.slice(1);
      }

      const filePath = path.join(PUBLIC_DIR, relativePath);

      // Security check: prevent directory traversal
      if (!filePath.startsWith(PUBLIC_DIR + path.sep)) {
        return sendError(res, 403, 'Acesso Proibido');
      }

      // Require authentication for private uploaded images and payment receipts
      if (filePath.startsWith(UPLOADS_DIR + path.sep) && !currentUser) {
        return sendError(res, 401, 'Autenticação necessária para acessar este arquivo.');
      }

      if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
        const ext = path.extname(filePath).toLowerCase();
        const contentType = MIME_TYPES[ext] || 'application/octet-stream';
        res.writeHead(200, { ...SECURITY_HEADERS, 'Content-Type': contentType });
        const stream = fs.createReadStream(filePath);
        return stream.pipe(res);
      }

      if (isHtmlBrowserRequest()) {
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        return res.end(renderErrorHtmlPage(
          404,
          'Página não encontrada',
          'O endereço acessado não existe neste sistema.',
          pathname
        ));
      }
      return sendError(res, 404, 'Arquivo não encontrado');
    }

    // If nothing matched
    return sendError(res, 404, 'Rota não encontrada');

  } catch (err) {
    console.error('Server Error:', err);
    const accept = String(req.headers.accept || '');
    if (!String(req.url || '').startsWith('/api/') && accept.includes('text/html')) {
      res.writeHead(500, { 'Content-Type': 'text/html; charset=utf-8' });
      return res.end(`<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><title>500 · SneakerFlow</title><style>body{margin:0;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;background:#f8fafc;color:#0f172a;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px}.card{max-width:440px;width:100%;background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:32px;text-align:center}a{display:inline-block;margin-top:16px;padding:10px 18px;border-radius:8px;background:#0f172a;color:#fff;font-size:13px;font-weight:600;text-decoration:none}</style></head><body><div class="card"><h2>Erro interno (500)</h2><p style="font-size:13px;color:#64748b">Ocorreu uma falha inesperada no servidor.</p><a href="/">Voltar para o SneakerFlow</a></div></body></html>`);
    }
    return sendError(res, 500, err.message || 'Erro interno do servidor');
  }
});

function getLocalNetworkIPs() {
  const nets = os.networkInterfaces();
  const ips = [];
  for (const [name, list] of Object.entries(nets)) {
    if (/vEthernet|WSL|Docker|VirtualBox|VMware/i.test(name)) continue;
    for (const net of list) {
      if (net.family === 'IPv4' && !net.internal) {
        ips.push({ name, address: net.address });
      }
    }
  }
  return ips;
}

function startServer(port) {
  const s = server.listen(port);
  
  s.once('listening', () => {
    const lanIPs = getLocalNetworkIPs();
    console.log(`=======================================================`);
    console.log(`SneakerFlow rodando com sucesso!`);
    console.log(`PC (Local):        http://localhost:${port}`);
    if (lanIPs.length > 0) {
      lanIPs.forEach(ip => {
        console.log(`Celular (${ip.name}): http://${ip.address}:${port}`);
      });
    }
    console.log(`=======================================================`);
  });

  s.once('error', (err) => {
    if ((err.code === 'EACCES' || err.code === 'EADDRINUSE') && port === 3000) {
      console.warn(`Porta 3000 ocupada ou restrita pelo Windows, iniciando automaticamente na porta 3001...`);
      startServer(3001);
    } else {
      console.error('Server Listen Error:', err);
    }
  });
}

startServer(PORT);
