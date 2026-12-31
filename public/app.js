// ========================================================
// SNEAKERFLOW - CLIENT APPLICATION (CLEAN TAILWIND UI)
// ========================================================

const ICONS = {
  check: '<svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>',
  clock: '<svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',
  truck: '<svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0"/></svg>',
  box: '<svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>',
  edit: '<svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>',
  copy: '<svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>',
  trash: '<svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>',
  chat: '<svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>',
  phone: '<svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>',
  plus: '<svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg>',
  x: '<svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>',
  calendar: '<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
  alert: '<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',
  printer: '<svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 9V4h12v5M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2M6 14h12v6H6v-6z"/></svg>',
  eye: '<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>',
  eyeOff: '<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/></svg>'
};

const state = {
  currentPeriod: 'todos',
  contacts: [],
  models: [],
  orders: [],
  pendingListOrders: [],
  lastSalesTrend: [],
  lastDashboardData: null,
  dashboardPrivacy: localStorage.getItem('sneakerflow_dashboard_privacy') === '1',
  activeModelDropdownRowId: null,
  activeColorDropdownRowId: null,
  settings: {
    pix_key: '00000000000',
    pix_name: 'SUA DISTRIBUIDORA LTDA',
    store_name: 'SneakerFlow'
  },
  upcomingFriday: '',
  lastFriday: '',
  quickDates: null,
  contactFilterType: 'cliente',
  modelCategoryFilter: 'todos',
  selectedFileBase64: null,
  selectedFileName: '',
  selectedContactPhotoBase64: null,
  selectedContactPhotoName: '',
  selectedProfileContactPhotoBase64: null,
  selectedProfileContactPhotoName: '',
  importContactsDraft: [],
  importFileName: '',
  importDropzoneBound: false,
  labelTextSettings: null,
  currentUser: null,
  authProfiles: [],
  stockItems: [],
  stockMovements: [],
  stockSummary: null,
  stockScanMode: 'entrada',
  stockCategoryFilter: 'todos',
  activeBoxLabelItem: null
};

// --- AUTHENTICATION & BOOTSTRAP ---
let authFetchPatched = false;
function installAuthFetchInterceptor() {
  if (authFetchPatched) return;
  authFetchPatched = true;
  const origFetch = window.fetch.bind(window);
  window.fetch = async (input, init) => {
    const response = await origFetch(input, init);
    const reqUrl = typeof input === 'string' ? input : (input?.url || '');
    if (response.status === 401 && reqUrl.startsWith('/api/') && !reqUrl.startsWith('/api/auth/')) {
      handleUnauthorizedSession();
    }
    return response;
  };
}

async function handleUnauthorizedSession() {
  state.currentUser = null;
  updateHeaderUserBadge();
  const overlay = document.getElementById('authLoginOverlay');
  if (overlay && overlay.classList.contains('hidden')) {
    await checkAuthAndBoot({ skipBootstrap: true });
  }
}

function updateHeaderUserBadge() {
  const badge = document.getElementById('headerUserBadge');
  const avatar = document.getElementById('headerUserAvatar');
  const nameEl = document.getElementById('headerUserName');
  if (!badge || !avatar || !nameEl) return;

  if (state.currentUser) {
    const display = state.currentUser.display_name || state.currentUser.username || 'Perfil';
    avatar.textContent = display.trim().charAt(0).toUpperCase() || 'U';
    nameEl.textContent = display;
    badge.classList.remove('hidden');
    badge.classList.add('inline-flex');
  } else {
    badge.classList.add('hidden');
    badge.classList.remove('inline-flex');
  }
}

function renderAuthProfileCards() {
  const container = document.getElementById('authProfileCards');
  const hiddenInput = document.getElementById('authSelectedUserId');
  if (!container || !hiddenInput) return;

  const profiles = state.authProfiles || [];
  if (!profiles.length) {
    container.innerHTML = '<div class="col-span-2 text-xs text-slate-500">Nenhum perfil encontrado.</div>';
    return;
  }

  let selectedId = Number(hiddenInput.value);
  if (!profiles.some(p => Number(p.id) === selectedId)) {
    selectedId = Number(profiles[0].id);
    hiddenInput.value = String(selectedId);
  }

  container.innerHTML = profiles.map(p => {
    const isSel = Number(p.id) === selectedId;
    const initial = String(p.display_name || p.username || 'P').trim().charAt(0).toUpperCase();
    return `
      <button type="button" onclick="selectAuthProfile(${p.id})"
        class="flex items-center gap-2.5 p-2.5 rounded-xl border text-left transition cursor-pointer ${
          isSel
            ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
            : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'
        }">
        <span class="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
          isSel ? 'bg-white text-slate-900' : 'bg-slate-100 text-slate-700'
        }">${escapeHtml(initial)}</span>
        <div class="min-w-0 flex-1">
          <div class="text-xs font-bold truncate">${escapeHtml(p.display_name)}</div>
          <div class="text-[10px] truncate ${isSel ? 'text-slate-300' : 'text-slate-500'}">@${escapeHtml(p.username)}</div>
        </div>
      </button>
    `;
  }).join('');
}

function selectAuthProfile(userId) {
  const hiddenInput = document.getElementById('authSelectedUserId');
  if (hiddenInput) hiddenInput.value = String(userId);
  renderAuthProfileCards();
  const errBox = document.getElementById('authLoginError');
  if (errBox) errBox.classList.add('hidden');
  document.getElementById('authPasswordInput')?.focus();
}

function showAuthOverlay() {
  const overlay = document.getElementById('authLoginOverlay');
  if (!overlay) return;
  renderAuthProfileCards();
  const pw = document.getElementById('authPasswordInput');
  if (pw) pw.value = '';
  const errBox = document.getElementById('authLoginError');
  if (errBox) errBox.classList.add('hidden');
  overlay.classList.remove('hidden');
  setTimeout(() => pw?.focus(), 60);
}

function hideAuthOverlay() {
  const overlay = document.getElementById('authLoginOverlay');
  if (overlay) overlay.classList.add('hidden');
}

async function checkAuthAndBoot(options = {}) {
  try {
    const res = await fetch('/api/auth/status');
    if (!res.ok) {
      state.authProfiles = [];
      state.currentUser = null;
      updateHeaderUserBadge();
      showAuthOverlay();
      const errBox = document.getElementById('authLoginError');
      if (errBox) {
        errBox.textContent = 'O servidor antigo ainda está em execução na porta 3000. Feche a janela anterior e reabra pelo iniciar.bat.';
        errBox.classList.remove('hidden');
      }
      return;
    }
    const data = await res.json();
    state.authProfiles = data.profiles || [];
    state.currentUser = data.authenticated ? data.user : null;
    updateHeaderUserBadge();

    if (data.authenticated && data.user) {
      hideAuthOverlay();
      if (!options.skipBootstrap) {
        await bootstrapAppData();
      }
    } else {
      showAuthOverlay();
    }
  } catch (err) {
    console.error('Erro ao verificar sessão:', err);
    showToast('Erro de conexão ao verificar sessão.', 'error');
  }
}

async function handleAuthLogin(e) {
  e.preventDefault();
  const form = e.currentTarget || e.target;
  const userId = Number(document.getElementById('authSelectedUserId')?.value) || 0;
  const password = document.getElementById('authPasswordInput')?.value || '';
  const errBox = document.getElementById('authLoginError');

  if (!userId) {
    if (errBox) {
      errBox.textContent = 'Selecione um perfil para entrar.';
      errBox.classList.remove('hidden');
    }
    return;
  }
  if (!password) {
    if (errBox) {
      errBox.textContent = 'Digite a senha do perfil.';
      errBox.classList.remove('hidden');
    }
    document.getElementById('authPasswordInput')?.focus();
    return;
  }

  await withFormSubmitLock(form, async () => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: userId, password })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        if (errBox) {
          errBox.textContent = data.error || 'Senha incorreta.';
          errBox.classList.remove('hidden');
        }
        document.getElementById('authPasswordInput')?.select();
        return;
      }

      state.currentUser = data.user;
      updateHeaderUserBadge();
      hideAuthOverlay();
      showToast(`Bem-vindo(a), ${data.user.display_name}.`);
      await bootstrapAppData();
    } catch (err) {
      if (errBox) {
        errBox.textContent = 'Erro de conexão com o servidor.';
        errBox.classList.remove('hidden');
      }
    }
  });
}

async function logoutCurrentUser() {
  try {
    await fetch('/api/auth/logout', { method: 'POST' });
  } catch (_) {}
  state.currentUser = null;
  state.orders = [];
  state.pendingListOrders = [];
  state.lastDashboardData = null;
  updateHeaderUserBadge();
  await checkAuthAndBoot({ skipBootstrap: true });
}

async function bootstrapAppData() {
  await loadSettings();
  await loadFridaysInfo();
  await loadContacts();
  await loadModels();
  await loadDashboard();
  await loadOrders();
  await loadPendingListOrders();
  await loadStock({ silent: true });
  initGenerator();
  initLabelGenerator();
  updateBackupStatusUI();
}

// --- INIT ---
document.addEventListener('DOMContentLoaded', async () => {
  installAuthFetchInterceptor();
  updateDashboardPrivacyButton();
  initCustomTooltips();
  document.title = TAB_TITLES['tab-dashboard'] || 'SneakerFlow';

  await checkAuthAndBoot();

  const itemsContainer = document.getElementById('orderItemsTableContainer');
  if (itemsContainer) {
    itemsContainer.addEventListener('scroll', () => {
      if (state.activeModelDropdownRowId) positionOrderItemModelDropdown(state.activeModelDropdownRowId);
      if (state.activeColorDropdownRowId) positionOrderItemColorDropdown(state.activeColorDropdownRowId);
    });
  }

  window.addEventListener('resize', () => {
    if (state.lastSalesTrend) renderChart(state.lastSalesTrend);
    if (state.activeModelDropdownRowId) closeOrderItemModelDropdown();
    if (state.activeColorDropdownRowId) closeOrderItemColorDropdown();
  });
});

// --- TABS NAVIGATION ---
const TAB_TITLES = {
  'tab-dashboard': 'Dashboard · SneakerFlow',
  'tab-orders': 'Pedidos e Despachos · SneakerFlow',
  'tab-models': 'Modelos e Fotos · SneakerFlow',
  'tab-contacts': 'Clientes e Fornecedores · SneakerFlow',
  'tab-generator': 'Gerador de Lista · SneakerFlow',
  'tab-labels': 'Etiquetas Térmicas · SneakerFlow',
  'tab-stock': 'Estoque · SneakerFlow'
};

function initCustomTooltips() {
  const tipEl = document.getElementById('sfFloatingTooltip');
  if (!tipEl) return;

  let activeTarget = null;
  let showTimer = null;

  const hideTooltip = () => {
    clearTimeout(showTimer);
    activeTarget = null;
    tipEl.classList.add('hidden');
  };

  const positionTooltip = (target) => {
    const text = target.getAttribute('data-tooltip');
    if (!text) return;
    tipEl.textContent = text;
    tipEl.classList.remove('hidden');

    const rect = target.getBoundingClientRect();
    const tipRect = tipEl.getBoundingClientRect();
    const margin = 8;

    let left = rect.left + (rect.width / 2) - (tipRect.width / 2);
    left = Math.max(margin, Math.min(left, window.innerWidth - tipRect.width - margin));

    let top = rect.top - tipRect.height - 6;
    if (top < margin) {
      top = rect.bottom + 6;
    }

    tipEl.style.left = `${Math.round(left)}px`;
    tipEl.style.top = `${Math.round(top)}px`;
  };

  document.addEventListener('mouseover', (e) => {
    const target = e.target.closest ? e.target.closest('[data-tooltip]') : null;
    if (!target) return;
    if (activeTarget === target) return;
    clearTimeout(showTimer);
    activeTarget = target;
    showTimer = setTimeout(() => {
      if (activeTarget === target && document.body.contains(target)) {
        positionTooltip(target);
      }
    }, 120);
  });

  document.addEventListener('mouseout', (e) => {
    if (!activeTarget) return;
    const rel = e.relatedTarget;
    if (!rel || !activeTarget.contains(rel)) {
      hideTooltip();
    }
  });

  document.addEventListener('focusin', (e) => {
    const target = e.target.closest ? e.target.closest('[data-tooltip]') : null;
    if (!target) return;
    activeTarget = target;
    positionTooltip(target);
  });

  document.addEventListener('focusout', hideTooltip);
  document.addEventListener('mousedown', hideTooltip);
  window.addEventListener('scroll', hideTooltip, true);
}

function switchTab(tabId) {
  document.title = TAB_TITLES[tabId] || 'SneakerFlow';
  document.querySelectorAll('.tab-btn').forEach(btn => {
    const isActive = btn.dataset.tab === tabId;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', String(isActive));
  });
  document.querySelectorAll('.tab-content').forEach(tab => {
    tab.classList.toggle('active', tab.id === tabId);
  });

  if (tabId === 'tab-dashboard') loadDashboard();
  if (tabId === 'tab-orders') loadOrders();
  if (tabId === 'tab-models') loadModels();
  if (tabId === 'tab-contacts') loadContacts();
  if (tabId === 'tab-generator') {
    loadPendingListOrders();
    updateGeneratorPreview();
  }
  if (tabId === 'tab-labels') {
    loadOrdersForLabels();
    updateLabelPreview();
  }
  if (tabId === 'tab-stock') {
    loadStock().then(() => {
      const scanInput = document.getElementById('stockScannerInput');
      if (scanInput && !document.querySelector('.modal-overlay.active')) {
        setTimeout(() => scanInput.focus(), 60);
      }
    });
  }
}

// --- UTILITIES ---
function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatCurrency(val) {
  return Number(val || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}

function formatDate(dateStr) {
  if (!dateStr) return '-';
  const parts = dateStr.split('-');
  if (parts.length === 3) {
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  }
  return dateStr;
}

function formatDateTime(dateTimeStr) {
  if (!dateTimeStr) return '-';
  const d = new Date(dateTimeStr);
  if (isNaN(d.getTime())) return dateTimeStr;
  return d.toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
}

function cleanPhone(phone) {
  return (phone || '').replace(/\D/g, '');
}

function getWhatsAppUrl(phone, message = '') {
  let clean = cleanPhone(phone);
  if (clean.startsWith('00')) {
    clean = clean.slice(2);
  }

  const raw = String(phone || '').trim();
  const hasPlus = raw.startsWith('+');

  // Só adiciona DDI 55 se for estritamente um número nacional brasileiro sem DDI (10 ou 11 dígitos, ex: DDD 11 a 99).
  // Se o usuário já cadastrou o contato com DDI (ex: +54 Argentina, +598 Uruguai, +55 Brasil, ou se já começa com DDI internacional ou tem 12+ dígitos),
  // mantém o contato original intacto, sem prefixar 55 indevidamente.
  const hasInternationalPrefix = hasPlus ||
    clean.startsWith('54') ||
    clean.startsWith('55') ||
    clean.startsWith('598') ||
    clean.startsWith('595') ||
    clean.startsWith('56') ||
    clean.startsWith('591') ||
    clean.startsWith('57') ||
    clean.startsWith('51') ||
    clean.length >= 12;

  if (!hasInternationalPrefix && clean && (clean.length === 10 || clean.length === 11)) {
    clean = '55' + clean;
  }

  const params = new URLSearchParams();
  if (clean) params.set('phone', clean);
  if (message) params.set('text', message);

  const query = params.toString();
  return `https://api.whatsapp.com/send${query ? `?${query}` : ''}`;
}

function openWhatsApp(phone, message = '') {
  const url = getWhatsAppUrl(phone, message);
  const isMobile = /Android|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i.test(navigator.userAgent);

  if (isMobile) {
    window.location.href = url;
  } else {
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
  }
}

function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type === 'error' ? 'toast-error' : ''}`;
  toast.innerHTML = `
    <span class="${type === 'error' ? 'text-rose-200' : 'text-emerald-400'}">${type === 'error' ? ICONS.alert : ICONS.check}</span>
    <span>${escapeHtml(message)}</span>
  `;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    setTimeout(() => toast.remove(), 250);
  }, 3500);
}

// --- MODALS (Accessible Focus Management) ---
let lastFocusedBeforeModal = null;
let confirmDialogResolver = null;

function openConfirmModal({
  title = 'Confirmar ação',
  message = '',
  confirmText = 'Confirmar',
  cancelText = 'Cancelar',
  danger = true
} = {}) {
  const modal = document.getElementById('modalConfirmDialog');
  if (!modal) return Promise.resolve(false);

  if (confirmDialogResolver) {
    confirmDialogResolver(false);
    confirmDialogResolver = null;
  }

  const titleEl = document.getElementById('confirmDialogTitle');
  const msgEl = document.getElementById('confirmDialogMessage');
  const okBtn = document.getElementById('btnConfirmDialogOk');
  const cancelBtn = document.getElementById('btnConfirmDialogCancel');
  const iconBox = document.getElementById('confirmDialogIconBox');

  if (titleEl) titleEl.textContent = title;
  if (msgEl) msgEl.textContent = message;
  if (cancelBtn) cancelBtn.textContent = cancelText;
  if (okBtn) {
    okBtn.textContent = confirmText;
    okBtn.className = danger
      ? 'px-4 py-2 rounded-lg text-xs font-semibold text-white bg-rose-600 hover:bg-rose-700 transition'
      : 'px-4 py-2 rounded-lg text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 transition';
  }
  if (iconBox) {
    iconBox.className = danger
      ? 'w-10 h-10 rounded-full bg-rose-50 text-rose-600 border border-rose-200 flex items-center justify-center shrink-0'
      : 'w-10 h-10 rounded-full bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center shrink-0';
  }

  return new Promise((resolve) => {
    confirmDialogResolver = resolve;
    const finish = (accepted) => {
      const fn = confirmDialogResolver;
      confirmDialogResolver = null;
      closeModal('modalConfirmDialog');
      if (fn) fn(accepted);
    };

    if (okBtn) okBtn.onclick = () => finish(true);
    if (cancelBtn) cancelBtn.onclick = () => finish(false);
    openModal('modalConfirmDialog');
  });
}

function clearFormErrors(container) {
  if (!container) return;
  container.querySelectorAll('.sf-field-error').forEach(el => el.classList.remove('sf-field-error'));
  container.querySelectorAll('.sf-error-msg').forEach(el => el.remove());
}

function getValidationErrorMessage(el) {
  const v = el.validity;
  if (!v || v.valid) return '';
  if (v.valueMissing) return 'Campo obrigatório.';
  if (v.rangeUnderflow) return `Informe um valor maior ou igual a ${el.min}.`;
  if (v.rangeOverflow) return `Informe um valor menor ou igual a ${el.max}.`;
  if (v.stepMismatch) return 'Informe um valor válido.';
  if (v.typeMismatch) return 'Formato inválido.';
  return el.validationMessage || 'Valor inválido.';
}

function markFieldError(el, message) {
  if (!el) return;
  el.classList.add('sf-field-error');

  let anchor = el;
  if (el.parentElement && el.parentElement.classList.contains('relative')) {
    anchor = el.parentElement;
  }

  const next = anchor.nextElementSibling;
  if (next && next.classList.contains('sf-error-msg')) {
    next.textContent = message;
  } else {
    const p = document.createElement('p');
    p.className = 'sf-error-msg';
    p.textContent = message;
    anchor.insertAdjacentElement('afterend', p);
  }

  const clearOnEdit = () => {
    el.classList.remove('sf-field-error');
    const sibling = anchor.nextElementSibling;
    if (sibling && sibling.classList.contains('sf-error-msg')) {
      sibling.remove();
    }
  };
  el.addEventListener('input', clearOnEdit, { once: true });
  el.addEventListener('change', clearOnEdit, { once: true });
}

function validateFormFields(form) {
  if (!form) return true;
  clearFormErrors(form);

  let firstInvalidEl = null;
  const fields = Array.from(form.querySelectorAll('input, select, textarea'));

  for (const el of fields) {
    if (el.disabled) continue;

    if (el.type === 'hidden') {
      const targetId = el.dataset.visibleTarget;
      if (targetId && !String(el.value || '').trim()) {
        const visibleTarget = document.getElementById(targetId);
        if (visibleTarget && !visibleTarget.closest('.hidden')) {
          markFieldError(visibleTarget, el.dataset.requiredMsg || 'Selecione uma opção.');
          if (!firstInvalidEl) firstInvalidEl = visibleTarget;
        }
      }
      continue;
    }

    if (el.closest('.hidden')) continue;

    if (!el.checkValidity()) {
      markFieldError(el, getValidationErrorMessage(el));
      if (!firstInvalidEl) firstInvalidEl = el;
    }
  }

  if (firstInvalidEl) {
    firstInvalidEl.focus();
    if (typeof firstInvalidEl.scrollIntoView === 'function') {
      firstInvalidEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    showToast('Revise os campos destacados em vermelho.', 'error');
    return false;
  }

  return true;
}

async function withFormSubmitLock(form, asyncTask, loadingLabel = 'Salvando...') {
  const btn = form ? form.querySelector('button[type="submit"]') : null;
  if (btn && btn.disabled) return;
  const origText = btn ? btn.textContent : '';
  if (btn) {
    btn.disabled = true;
    btn.textContent = loadingLabel;
    btn.classList.add('opacity-70', 'cursor-wait');
  }
  try {
    return await asyncTask();
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = origText;
      btn.classList.remove('opacity-70', 'cursor-wait');
    }
  }
}

function openModal(modalId) {
  const el = document.getElementById(modalId);
  if (el) {
    clearFormErrors(el);
    lastFocusedBeforeModal = document.activeElement;
    el.classList.add('active');
    document.body.style.overflow = 'hidden';
    if (modalId === 'modalSettings') {
      loadDatabaseBackupInfo();
      loadSettingsUsers();
    }
    const firstFocusable = el.querySelector('input:not([type="hidden"]):not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled])');
    if (firstFocusable) {
      setTimeout(() => firstFocusable.focus(), 40);
    }
  }
}

let modalMouseDownTarget = null;

function closeModal(modalId) {
  if (modalId === 'modalNewOrder') {
    if (typeof closeOrderItemModelDropdown === 'function') closeOrderItemModelDropdown();
    if (typeof closeOrderItemColorDropdown === 'function') closeOrderItemColorDropdown();
  }
  const el = document.getElementById(modalId);
  if (el && modalId === 'modalNewModel' && el.classList.contains('active') && typeof saveNewModelDraft === 'function') {
    saveNewModelDraft();
  }
  if (el) {
    el.classList.remove('active');
    if (modalId === 'modalConfirmDialog' && confirmDialogResolver) {
      const fn = confirmDialogResolver;
      confirmDialogResolver = null;
      fn(false);
    }
    if (!document.querySelector('.modal-overlay.active')) {
      document.body.style.overflow = '';
      if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
        lastFocusedBeforeModal.focus();
        lastFocusedBeforeModal = null;
      }
    }
  }
}

window.addEventListener('mousedown', (e) => {
  modalMouseDownTarget = e.target;
});

window.addEventListener('click', (e) => {
  if (e.target.classList && e.target.classList.contains('modal-overlay') && modalMouseDownTarget === e.target) {
    closeModal(e.target.id);
  }
  modalMouseDownTarget = null;
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const confirmModal = document.getElementById('modalConfirmDialog');
    if (confirmModal && confirmModal.classList.contains('active')) {
      closeModal('modalConfirmDialog');
      return;
    }
    const lightbox = document.getElementById('modalImageLightbox');
    if (lightbox && lightbox.classList.contains('active')) {
      closeModal('modalImageLightbox');
      return;
    }
    document.querySelectorAll('.modal-overlay.active').forEach(m => closeModal(m.id));
  }
});

// --- SETTINGS ---
async function loadSettings() {
  try {
    const res = await fetch('/api/settings');
    if (res.ok) {
      const data = await res.json();
      state.settings = { ...state.settings, ...data };
      document.getElementById('settingsPixKey').value = state.settings.pix_key || '';
      document.getElementById('settingsPixName').value = state.settings.pix_name || '';
      document.getElementById('settingsStoreName').value = state.settings.store_name || '';

      const genKey = document.getElementById('genPixKey');
      const genName = document.getElementById('genPixName');
      if (genKey) genKey.value = state.settings.pix_key || '';
      if (genName) genName.value = state.settings.pix_name || '';
    }
  } catch (err) {
    console.error('Error loading settings:', err);
  }
}

async function handleSaveSettings(e) {
  e.preventDefault();
  const form = e.currentTarget || e.target;
  if (!validateFormFields(form)) return;
  const key = document.getElementById('settingsPixKey').value.trim();
  const name = document.getElementById('settingsPixName').value.trim();
  const store = document.getElementById('settingsStoreName').value.trim();

  await withFormSubmitLock(form, async () => {
    try {
      const res = await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pix_key: key, pix_name: name, store_name: store })
      });
      if (res.ok) {
        state.settings.pix_key = key;
        state.settings.pix_name = name;
        state.settings.store_name = store;
        const genKey = document.getElementById('genPixKey');
        const genName = document.getElementById('genPixName');
        if (genKey) genKey.value = key;
        if (genName) genName.value = name;
        showToast('Configurações salvas com sucesso.');
        closeModal('modalSettings');
        updateGeneratorPreview();
      }
    } catch (err) {
      showToast('Erro ao salvar configurações.', 'error');
    }
  });
}

// ==========================================
// BACKUP EM 1 CLIQUE & RESTAURAÇÃO DE BANCO
// ==========================================
function downloadDatabaseBackup() {
  showToast('Iniciando download do backup do banco...', 'info');

  const downloadLink = document.createElement('a');
  downloadLink.href = '/api/backup/download?t=' + Date.now();
  downloadLink.download = '';
  document.body.appendChild(downloadLink);
  downloadLink.click();
  downloadLink.remove();

  const now = new Date();
  const timeStr = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  const dateStr = now.toLocaleDateString('pt-BR');
  localStorage.setItem('sneakerflow_last_backup', `${dateStr} às ${timeStr}`);

  setTimeout(() => {
    showToast('Backup baixado com sucesso! Arquivo .db protegido.', 'success');
    updateBackupStatusUI();
  }, 900);
}

async function loadDatabaseBackupInfo() {
  try {
    const res = await fetch('/api/backup/info');
    if (res.ok) {
      const data = await res.json();
      if (data.success && data.stats) {
        const s = data.stats;
        const sizeBadge = document.getElementById('backupDbSizeBadge');
        if (sizeBadge) sizeBadge.textContent = s.sizeFormatted || 'Ativo';

        const ordEl = document.getElementById('backupStatsOrders');
        if (ordEl) ordEl.textContent = s.ordersCount;

        const contEl = document.getElementById('backupStatsContacts');
        if (contEl) contEl.textContent = s.contactsCount;

        const modEl = document.getElementById('backupStatsModels');
        if (modEl) modEl.textContent = s.modelsCount;
      }
    }
  } catch (err) {
    console.error('Erro ao buscar estatísticas do backup:', err);
  }
  updateBackupStatusUI();
}

function updateBackupStatusUI() {
  const lastHint = document.getElementById('backupLastDownloadedHint');
  if (lastHint) {
    const saved = localStorage.getItem('sneakerflow_last_backup');
    if (saved) {
      lastHint.textContent = `Último backup salvo: ${saved}`;
    } else {
      lastHint.textContent = 'Recomendado fazer backup semanalmente.';
    }
  }
}

async function handleRestoreDatabaseFile(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  if (!file.name.toLowerCase().endsWith('.db')) {
    showToast('Selecione um arquivo de banco SQLite válido (.db).', 'error');
    event.target.value = '';
    return;
  }

  const confirmed = await openConfirmModal({
    title: 'Restaurar banco de dados',
    message: `Você selecionou "${file.name}".\n\nRestaurar este backup substituirá permanentemente todos os pedidos, clientes e modelos atuais pelos dados do arquivo.\n\nDeseja continuar?`,
    confirmText: 'Restaurar Backup',
    danger: true
  });

  if (!confirmed) {
    event.target.value = '';
    return;
  }

  showToast('Restaurando banco de dados, aguarde...', 'info');

  const reader = new FileReader();
  reader.onload = async function() {
    try {
      const base64Data = reader.result;
      const res = await fetch('/api/backup/restore', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: base64Data, filename: file.name })
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Falha ao restaurar banco');
      }

      showToast('Banco de dados restaurado com sucesso!', 'success');
      event.target.value = '';
      closeModal('modalSettings');

      setTimeout(() => {
        window.location.reload();
      }, 1000);
    } catch (err) {
      console.error('Erro ao restaurar:', err);
      showToast('Erro ao restaurar: ' + (err.message || 'Arquivo inválido'), 'error');
      event.target.value = '';
    }
  };

  reader.onerror = function() {
    showToast('Erro ao ler arquivo selecionado.', 'error');
    event.target.value = '';
  };

  reader.readAsDataURL(file);
}

// --- FRIDAYS & QUICK DATES ---
async function loadFridaysInfo() {
  try {
    const res = await fetch('/api/fridays');
    if (res.ok) {
      const data = await res.json();
      state.upcomingFriday = data.upcomingFriday;
      state.lastFriday = data.lastFriday;
      document.getElementById('headerFridayDate').textContent = formatDate(data.upcomingFriday);

      const sel = document.getElementById('orderFilterFriday');
      const prevVal = sel.value;
      sel.innerHTML = '<option value="">Todas as Sextas de Despacho</option>';
      data.history.forEach(h => {
        const isUpcoming = h.dispatch_friday === data.upcomingFriday;
        const opt = document.createElement('option');
        opt.value = h.dispatch_friday;
        opt.textContent = `${formatDate(h.dispatch_friday)} (${h.total_boxes || 0} cx - ${formatCurrency(h.total_amount)})${isUpcoming ? ' [Próximo]' : ''}`;
        sel.appendChild(opt);
      });
      if (prevVal) sel.value = prevVal;
    }

    const qRes = await fetch('/api/quick-dates');
    if (qRes.ok) {
      state.quickDates = await qRes.json();
      if (!state.lastFriday && state.quickDates.lastFriday) {
        state.lastFriday = state.quickDates.lastFriday;
      }
    }
  } catch (err) {
    console.error('Error loading fridays info:', err);
  }
}

// ========================================================
// 1. DASHBOARD CONTROLLER
// ========================================================
function toggleDashboardPrivacy() {
  state.dashboardPrivacy = !state.dashboardPrivacy;
  localStorage.setItem('sneakerflow_dashboard_privacy', state.dashboardPrivacy ? '1' : '0');
  updateDashboardPrivacyButton();
  if (state.lastDashboardData) {
    renderDashboardData(state.lastDashboardData);
  }
}

function updateDashboardPrivacyButton() {
  const btn = document.getElementById('btnDashboardPrivacy');
  const iconEl = document.getElementById('dashboardPrivacyIcon');
  const labelEl = document.getElementById('dashboardPrivacyLabel');
  if (!btn) return;

  const isHidden = !!state.dashboardPrivacy;
  btn.setAttribute('aria-pressed', String(isHidden));
  if (iconEl) iconEl.innerHTML = isHidden ? ICONS.eyeOff : ICONS.eye;
  if (labelEl) labelEl.textContent = isHidden ? 'Mostrar Valores' : 'Ocultar Valores';

  if (isHidden) {
    btn.className = 'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-slate-900 border border-slate-900 hover:bg-slate-800 transition shadow-xs';
  } else {
    btn.className = 'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 transition shadow-xs';
  }
}

function maskMoney(val) {
  return state.dashboardPrivacy ? 'R$ •••••' : formatCurrency(val);
}

function maskPct(val) {
  return state.dashboardPrivacy ? '••%' : `${val}%`;
}

// --- HOLIDAY CALENDAR & RECESS PERIODS ---
const MONTH_NAMES_PT = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
];
const WEEKDAY_NAMES_PT = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];

let holidayCalendarDate = new Date();

function computeEasterSunday(year) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day);
}

function addCalendarDays(dateObj, days) {
  const d = new Date(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate());
  d.setDate(d.getDate() + days);
  return d;
}

function toIsoDateKey(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getHolidaysForYear(year) {
  const list = [];
  const add = (month, day, name) => {
    const dt = new Date(year, month - 1, day);
    list.push({ date: toIsoDateKey(dt), day, month, name });
  };
  const addDateObj = (dt, name) => {
    list.push({ date: toIsoDateKey(dt), day: dt.getDate(), month: dt.getMonth() + 1, name });
  };

  add(1, 1, 'Confraternização Universal (Ano Novo)');
  add(4, 21, 'Tiradentes');
  add(5, 1, 'Dia do Trabalho');
  add(9, 7, 'Independência do Brasil');
  add(10, 12, 'Nossa Senhora Aparecida');
  add(11, 2, 'Finados');
  add(11, 15, 'Proclamação da República');
  add(11, 20, 'Dia Nacional de Zumbi e da Consciência Negra');
  add(12, 25, 'Natal');

  const easter = computeEasterSunday(year);
  addDateObj(addCalendarDays(easter, -48), 'Carnaval (Segunda-feira)');
  addDateObj(addCalendarDays(easter, -47), 'Carnaval (Terça-feira)');
  addDateObj(addCalendarDays(easter, -46), 'Quarta-feira de Cinzas');
  addDateObj(addCalendarDays(easter, -2), 'Sexta-feira Santa');
  addDateObj(easter, 'Páscoa');
  addDateObj(addCalendarDays(easter, 60), 'Corpus Christi');

  return list;
}

function getSavedCustomRecesses() {
  try {
    const raw = state.settings?.calendar_recesses;
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function getRecessPeriodsForYear(year) {
  const easter = computeEasterSunday(year);
  const carnivalStart = toIsoDateKey(addCalendarDays(easter, -50)); // Sábado de Carnaval
  const carnivalEnd = toIsoDateKey(addCalendarDays(easter, -46));   // Quarta de Cinzas

  const builtIn = [
    { id: `builtin-ny-${year}`, label: 'Recesso de Fim de Ano / Ano Novo', start: `${year}-01-01`, end: `${year}-01-04`, custom: false },
    { id: `builtin-carnival-${year}`, label: 'Semana de Recesso (Carnaval)', start: carnivalStart, end: carnivalEnd, custom: false },
    { id: `builtin-eoy-${year}`, label: 'Recesso de Fim de Ano / Férias Coletivas', start: `${year}-12-21`, end: `${year}-12-31`, custom: false }
  ];

  const custom = getSavedCustomRecesses().map((r, idx) => ({
    id: r.id || `custom-${idx}`,
    label: r.label || 'Semana de Recesso',
    start: r.start,
    end: r.end,
    custom: true
  })).filter(r => r.start && r.end);

  return [...builtIn, ...custom];
}

function toggleCustomRecessForm(forceState) {
  const box = document.getElementById('calendarCustomRecessBox');
  if (!box) return;
  const show = forceState !== undefined ? forceState : box.classList.contains('hidden');
  box.classList.toggle('hidden', !show);
  if (show) {
    const todayIso = toIsoDateKey(new Date());
    const startEl = document.getElementById('calRecessStart');
    const endEl = document.getElementById('calRecessEnd');
    if (startEl && !startEl.value) startEl.value = todayIso;
    if (endEl && !endEl.value) endEl.value = todayIso;
    document.getElementById('calRecessLabel')?.focus();
  }
}

async function addCustomRecessPeriod() {
  const label = document.getElementById('calRecessLabel')?.value.trim() || 'Semana de Recesso';
  const start = document.getElementById('calRecessStart')?.value || '';
  const end = document.getElementById('calRecessEnd')?.value || '';
  if (!start || !end || end < start) {
    showToast('Informe data de início e término válidas para o recesso.', 'error');
    return;
  }

  const list = getSavedCustomRecesses();
  list.push({ id: `rec_${Date.now()}`, label, start, end });
  const serialized = JSON.stringify(list);

  try {
    const res = await fetch('/api/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ calendar_recesses: serialized })
    });
    if (res.ok) {
      state.settings.calendar_recesses = serialized;
      document.getElementById('calRecessLabel').value = '';
      toggleCustomRecessForm(false);
      renderHolidayCalendar();
      showToast('Período de recesso adicionado ao calendário.');
    }
  } catch {
    showToast('Erro ao salvar recesso.', 'error');
  }
}

async function deleteCustomRecessPeriod(recessId) {
  const next = getSavedCustomRecesses().filter(r => r.id !== recessId);
  const serialized = JSON.stringify(next);
  try {
    const res = await fetch('/api/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ calendar_recesses: serialized })
    });
    if (res.ok) {
      state.settings.calendar_recesses = serialized;
      renderHolidayCalendar();
      showToast('Período de recesso removido.');
    }
  } catch {
    showToast('Erro ao remover recesso.', 'error');
  }
}

function openHolidayCalendarModal() {
  holidayCalendarDate = new Date();
  renderHolidayCalendar();
  openModal('modalHolidayCalendar');
}

function changeHolidayCalendarMonth(delta) {
  holidayCalendarDate = new Date(holidayCalendarDate.getFullYear(), holidayCalendarDate.getMonth() + delta, 1);
  renderHolidayCalendar();
}

function resetHolidayCalendarToday() {
  holidayCalendarDate = new Date();
  renderHolidayCalendar();
}

function renderHolidayCalendar() {
  const year = holidayCalendarDate.getFullYear();
  const monthIdx = holidayCalendarDate.getMonth();
  const month = monthIdx + 1;

  const labelEl = document.getElementById('holidayCalendarMonthLabel');
  if (labelEl) labelEl.textContent = `${MONTH_NAMES_PT[monthIdx]} ${year}`;

  const holidays = getHolidaysForYear(year).filter(h => h.month === month);
  const byDate = new Map();
  holidays.forEach(h => {
    if (!byDate.has(h.date)) byDate.set(h.date, []);
    byDate.get(h.date).push(h);
  });

  const allRecesses = getRecessPeriodsForYear(year);
  const monthStartIso = `${year}-${String(month).padStart(2, '0')}-01`;
  const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();
  const monthEndIso = `${year}-${String(month).padStart(2, '0')}-${String(daysInMonth).padStart(2, '0')}`;
  const monthRecesses = allRecesses.filter(r => r.start <= monthEndIso && r.end >= monthStartIso);

  const firstDayWeekday = new Date(year, monthIdx, 1).getDay();
  const todayKey = toIsoDateKey(new Date());

  const cells = [];
  for (let i = 0; i < firstDayWeekday; i++) {
    cells.push('<div class="h-14 sm:h-16 bg-slate-50/50"></div>');
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const dt = new Date(year, monthIdx, day);
    const key = toIsoDateKey(dt);
    const isToday = key === todayKey;
    const isFriday = dt.getDay() === 5;
    const dayHolidays = byDate.get(key) || [];
    const dayRecess = allRecesses.find(r => key >= r.start && key <= r.end);
    const hasHoliday = dayHolidays.length > 0;
    const hasRecess = Boolean(dayRecess);

    let bgClass = 'bg-white hover:bg-slate-50';
    if (isToday) bgClass = 'bg-slate-900 text-white';
    else if (hasHoliday) bgClass = 'bg-rose-50/80 hover:bg-rose-100/70';
    else if (hasRecess) bgClass = 'bg-amber-50/80 hover:bg-amber-100/60';
    else if (isFriday) bgClass = 'bg-blue-50/50 hover:bg-blue-50';

    const tooltipText = [
      isToday ? 'Hoje' : '',
      isFriday ? 'Sexta de Despacho' : '',
      ...dayHolidays.map(h => `Feriado: ${h.name}`),
      dayRecess ? `Recesso: ${dayRecess.label}` : ''
    ].filter(Boolean).join(' · ');

    const dots = [
      hasHoliday ? '<span class="w-1.5 h-1.5 rounded-full bg-rose-500"></span>' : '',
      hasRecess ? '<span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span>' : '',
      isFriday ? '<span class="w-1.5 h-1.5 rounded-full bg-blue-500"></span>' : ''
    ].filter(Boolean).join('');

    cells.push(`
      <div class="h-14 sm:h-16 p-1.5 flex flex-col justify-between transition ${bgClass}"
        ${tooltipText ? `data-tooltip="${escapeHtml(tooltipText)}"` : ''}>
        <div class="flex items-center justify-between">
          <span class="text-xs font-semibold tabular-nums ${isToday ? 'text-white' : hasHoliday ? 'text-rose-800' : hasRecess ? 'text-amber-800' : 'text-slate-800'}">${day}</span>
          ${dots ? `<div class="flex items-center gap-0.5">${dots}</div>` : ''}
        </div>
        ${dayHolidays[0] ? `
          <span class="text-[9px] leading-tight font-semibold truncate ${isToday ? 'text-slate-200' : 'text-rose-700'}">
            ${escapeHtml(dayHolidays[0].name)}
          </span>
        ` : hasRecess ? `
          <span class="text-[9px] leading-tight font-semibold truncate ${isToday ? 'text-amber-200' : 'text-amber-700'}">
            Recesso
          </span>
        ` : isFriday ? `
          <span class="text-[9px] leading-tight font-medium ${isToday ? 'text-slate-300' : 'text-blue-600'}">Despacho</span>
        ` : ''}
      </div>
    `);
  }

  const gridEl = document.getElementById('holidayCalendarGrid');
  if (gridEl) gridEl.innerHTML = cells.join('');

  const listEl = document.getElementById('holidayCalendarMonthList');
  if (listEl) {
    const entries = [];
    holidays.sort((a, b) => a.day - b.day).forEach(h => {
      const dt = new Date(year, h.month - 1, h.day);
      const isFri = dt.getDay() === 5;
      entries.push(`
        <div class="px-3 py-2 rounded-lg border border-slate-200 bg-white flex items-center justify-between gap-3 text-xs">
          <div class="flex items-center gap-2.5 min-w-0">
            <span class="px-1.5 py-0.5 rounded text-[10px] font-bold border bg-rose-50 text-rose-700 border-rose-200 shrink-0">Feriado</span>
            <span class="font-semibold text-slate-900 tabular-nums shrink-0">${String(h.day).padStart(2, '0')}/${String(h.month).padStart(2, '0')} (${WEEKDAY_NAMES_PT[dt.getDay()]})</span>
            <span class="text-slate-700 truncate">${escapeHtml(h.name)}</span>
          </div>
          ${isFri ? '<span class="px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 text-[10px] font-semibold shrink-0">Cai na Sexta</span>' : ''}
        </div>
      `);
    });

    monthRecesses.forEach(r => {
      entries.push(`
        <div class="px-3 py-2 rounded-lg border border-amber-200 bg-amber-50/50 flex items-center justify-between gap-3 text-xs">
          <div class="flex items-center gap-2.5 min-w-0">
            <span class="px-1.5 py-0.5 rounded text-[10px] font-bold border bg-amber-100 text-amber-800 border-amber-300 shrink-0">Recesso</span>
            <span class="font-semibold text-slate-900 tabular-nums shrink-0">${formatDate(r.start)} até ${formatDate(r.end)}</span>
            <span class="text-slate-700 truncate">${escapeHtml(r.label)}</span>
          </div>
          ${r.custom ? `
            <button type="button" onclick="deleteCustomRecessPeriod('${escapeHtml(r.id)}')"
              class="text-[11px] font-semibold text-rose-600 hover:text-rose-800 shrink-0">Remover</button>
          ` : ''}
        </div>
      `);
    });

    listEl.innerHTML = entries.length
      ? entries.join('')
      : '<div class="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-500 text-center">Nenhum feriado ou recesso registrado neste mês.</div>';
  }
}

function maskCount(val, suffix = '') {
  return state.dashboardPrivacy ? `••${suffix}` : `${val}${suffix}`;
}

async function loadDashboard() {
  try {
    const res = await fetch(`/api/dashboard?period=${state.currentPeriod}`);
    if (!res.ok) return;
    const data = await res.json();
    state.lastDashboardData = data;
    renderDashboardData(data);
  } catch (err) {
    console.error('Error loading dashboard:', err);
  }
}

function renderDashboardData(data) {
  if (!data) return;

  const rec = data.receivableSummary;
  document.getElementById('kpiReceivable').textContent = maskMoney(rec.total_receivable);
  document.getElementById('kpiUnpaidOrdersCount').textContent = maskCount(rec.unpaid_orders_count);

  const summary = data.periodSummary;
  document.getElementById('kpiTotalRevenue').textContent = maskMoney(summary.total_revenue);
  document.getElementById('kpiPaidRatio').textContent = maskMoney(summary.paid_revenue);
  document.getElementById('kpiPendingInPeriod').textContent = `Pendente: ${maskMoney(summary.pending_revenue)}`;

  const profit = data.profitSummary || {};
  const totalProfitEl = document.getElementById('kpiTotalProfit');
  if (totalProfitEl) totalProfitEl.textContent = maskMoney(profit.total_profit ?? summary.total_profit);

  const marginEl = document.getElementById('kpiProfitMargin');
  if (marginEl) marginEl.textContent = maskPct(summary.profit_margin ?? profit.profit_margin ?? 0);

  const avgWeeklyEl = document.getElementById('kpiAvgWeeklyProfit');
  if (avgWeeklyEl) {
    avgWeeklyEl.innerHTML = `${maskMoney(profit.avg_weekly_profit || 0)} <span class="text-xs font-normal text-slate-500">/ sem</span>`;
  }

  const avgMonthlyEl = document.getElementById('kpiAvgMonthlyProfit');
  if (avgMonthlyEl) {
    avgMonthlyEl.textContent = `${maskMoney(profit.avg_monthly_profit || 0)} / mês`;
  }

  // Demonstrativo Detalhado
  document.getElementById('statGrossRevenue').textContent = maskMoney(summary.total_revenue);
  document.getElementById('statTotalCost').textContent = maskMoney(summary.total_cost ?? profit.total_cost);
  document.getElementById('statNetProfit').textContent = maskMoney(summary.total_profit ?? profit.total_profit);
  document.getElementById('statMarginPct').textContent = maskPct(summary.profit_margin || 0);
  document.getElementById('statAvgWeekly').textContent = maskMoney(profit.avg_weekly_profit || 0);
  document.getElementById('statAvgMonthly').textContent = maskMoney(profit.avg_monthly_profit || 0);

  const dispBoxes = summary.dispatched_boxes || 0;
  const totBoxes = summary.total_boxes || 0;
  const awaiting = Math.max(0, totBoxes - dispBoxes);
  document.getElementById('statDispatchedRatio').textContent = state.dashboardPrivacy ? '•• / •• cx' : `${dispBoxes} / ${totBoxes} cx`;
  document.getElementById('statDispatchedDesc').textContent = state.dashboardPrivacy
    ? '•• despachadas / •• a despachar'
    : `${dispBoxes} despachadas / ${awaiting} a despachar`;

  const labels = {
    dia: 'Faturamento de hoje',
    semana: 'Últimos 7 dias',
    mes: 'Neste mês',
    ano: 'Neste ano',
    todos: 'Todo o histórico'
  };
  document.getElementById('kpiRevenuePeriodLabel').textContent = labels[state.currentPeriod] || 'No período';

  renderDebtors(data.debtors);
  state.lastSalesTrend = data.salesTrend || [];
  renderChart(state.lastSalesTrend);
  renderTopModels(data.topModels);
  renderRecentOrders(data.recentOrders);
}

function changePeriod(period) {
  state.currentPeriod = period;
  document.querySelectorAll('#periodFilterGroup .filter-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.period === period);
  });
  loadDashboard();
}

function renderDebtors(debtors) {
  const container = document.getElementById('debtorsListContainer');
  if (!debtors || debtors.length === 0) {
    container.innerHTML = `
      <div class="col-span-full py-8 text-center text-sm text-emerald-700 bg-emerald-50/50 rounded-lg border border-emerald-100">
        Nenhum cliente com pagamento pendente no momento. Todas as contas estão em dia.
      </div>
    `;
    return;
  }

  container.innerHTML = debtors.map(d => {
    const msg = `Olá ${d.customer_name}, tudo bem? Passando para atualizar sobre o fechamento dos pedidos de calçados. O valor pendente é de *${formatCurrency(d.total_debt)}* (${d.pending_orders_count} pedido(s)). Segue nossa chave Pix: *${state.settings.pix_key}* (Titular: ${state.settings.pix_name}). Assim que realizar o pagamento, por favor envie o comprovante por aqui. Obrigado.`;
    const waUrl = getWhatsAppUrl(d.customer_phone, msg);

    return `
      <div class="flex items-center justify-between gap-3 p-4 rounded-xl bg-slate-50/80 border border-rose-200/80 hover:border-rose-300 transition">
        <div class="flex items-center gap-3 min-w-0">
          <img src="${escapeHtml(d.customer_photo || '/assets/client1.svg')}" class="w-10 h-10 rounded-full object-cover border border-slate-200 shrink-0 bg-white" alt="${escapeHtml(d.customer_name)}">
          <div class="min-w-0">
            <h3 class="text-sm font-semibold text-slate-900 truncate">${escapeHtml(d.customer_name)}</h3>
            <p class="text-xs text-slate-500 truncate">${escapeHtml(d.customer_phone || 'Sem telefone')} · ${maskCount(d.pending_orders_count)} pendência(s)</p>
            <div class="text-sm font-bold text-rose-600 mt-0.5 tabular-nums">${maskMoney(d.total_debt)}</div>
          </div>
        </div>
        <a href="${waUrl}" target="_blank" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 transition shrink-0" data-tooltip="Abrir WhatsApp com cobrança" aria-label="Abrir WhatsApp com cobrança">
          ${ICONS.chat}
          <span>Cobrar</span>
        </a>
      </div>
    `;
  }).join('');
}

function renderChart(trend) {
  const canvas = document.getElementById('salesChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  if (rect.width === 0) return;

  const h = 250;
  canvas.width = rect.width * dpr;
  canvas.height = h * dpr;
  ctx.scale(dpr, dpr);

  const w = rect.width;
  ctx.clearRect(0, 0, w, h);

  if (!trend || trend.length === 0) {
    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 13px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Nenhuma venda registrada nos últimos 14 dias', w / 2, h / 2);
    return;
  }

  if (state.dashboardPrivacy) {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#e2e8f0';
    ctx.strokeRect(1, 1, w - 2, h - 2);
    ctx.fillStyle = '#64748b';
    ctx.font = '600 13px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Gráfico financeiro oculto pelo modo privacidade', w / 2, h / 2 - 6);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '400 12px Inter, sans-serif';
    ctx.fillText('Clique em "Mostrar Valores" no topo do Dashboard para visualizar', w / 2, h / 2 + 16);
    return;
  }

  const padding = { top: 24, right: 20, bottom: 36, left: 64 };
  const chartW = w - padding.left - padding.right;
  const chartH = h - padding.top - padding.bottom;
  const maxVal = Math.max(...trend.map(t => Number(t.daily_revenue) || 0), 500);

  // Horizontal grid lines
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1;
  const gridSteps = 4;
  for (let i = 0; i <= gridSteps; i++) {
    const y = padding.top + (chartH / gridSteps) * i;
    ctx.beginPath();
    ctx.moveTo(padding.left, y);
    ctx.lineTo(w - padding.right, y);
    ctx.stroke();

    const val = maxVal - (maxVal / gridSteps) * i;
    ctx.fillStyle = '#64748b';
    ctx.font = '11px Inter, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(`R$ ${Math.round(val)}`, padding.left - 10, y + 4);
  }

  // Dual bars: Revenue (slate-900) and Profit (emerald-500)
  const stepX = chartW / trend.length;
  const groupW = Math.min(40, stepX * 0.65);
  const singleBarW = Math.max(6, (groupW - 4) / 2);

  trend.forEach((item, idx) => {
    const centerX = padding.left + idx * stepX + stepX / 2;
    const rev = Number(item.daily_revenue) || 0;
    const prof = Math.max(0, Number(item.daily_profit) || 0);

    const revH = (rev / maxVal) * chartH;
    const profH = (prof / maxVal) * chartH;

    // Revenue bar
    ctx.fillStyle = '#0f172a';
    const revX = centerX - singleBarW - 1.5;
    const revY = padding.top + chartH - revH;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(revX, revY, singleBarW, revH, [3, 3, 0, 0]) : ctx.rect(revX, revY, singleBarW, revH);
    ctx.fill();

    // Profit bar
    ctx.fillStyle = '#10b981';
    const profX = centerX + 1.5;
    const profY = padding.top + chartH - profH;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(profX, profY, singleBarW, profH, [3, 3, 0, 0]) : ctx.rect(profX, profY, singleBarW, profH);
    ctx.fill();

    // Date label
    ctx.fillStyle = '#64748b';
    ctx.font = '11px Inter, sans-serif';
    ctx.textAlign = 'center';
    const parts = (item.order_date || '').split('-');
    const shortDate = parts.length === 3 ? `${parts[2]}/${parts[1]}` : (item.order_date || '');
    ctx.fillText(shortDate, centerX, h - padding.bottom + 18);

    // Boxes count above bar
    if (item.daily_boxes > 0) {
      ctx.fillStyle = '#334155';
      ctx.font = '600 10px Inter, sans-serif';
      ctx.fillText(`${item.daily_boxes}cx`, centerX, Math.min(revY, profY) - 6);
    }
  });
}

function renderTopModels(models) {
  const container = document.getElementById('topModelsList');
  if (!models || models.length === 0) {
    container.innerHTML = '<p class="text-xs text-slate-500 py-6 text-center">Nenhuma venda registrada no período.</p>';
    return;
  }

  container.innerHTML = models.map((m, idx) => `
    <div class="flex items-center justify-between gap-3 p-3 rounded-lg bg-slate-50 border border-slate-100">
      <div class="flex items-center gap-3 min-w-0">
        <span class="w-6 h-6 rounded-md ${idx === 0 ? 'bg-slate-900 text-white' : 'bg-slate-200 text-slate-700'} text-xs font-bold flex items-center justify-center shrink-0">
          ${idx + 1}
        </span>
        <div class="min-w-0">
          <div class="text-sm font-semibold text-slate-900 truncate">${escapeHtml(m.model_name)}</div>
          <div class="text-xs text-slate-500 tabular-nums">
            ${maskMoney(m.total_value)} ${m.total_profit !== undefined ? `· <span class="text-emerald-600 font-medium">+${maskMoney(m.total_profit)}</span>` : ''}
          </div>
        </div>
      </div>
      <span class="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-xs font-semibold text-slate-700 shrink-0 tabular-nums">
        ${maskCount(m.total_boxes, ' cx')}
      </span>
    </div>
  `).join('');
}

function renderRecentOrders(orders) {
  const tbody = document.getElementById('recentOrdersTbody');
  if (!orders || orders.length === 0) {
    tbody.innerHTML = '<tr><td colspan="9" class="py-10 text-center text-sm text-slate-500">Nenhum pedido registrado ainda.</td></tr>';
    return;
  }

  tbody.innerHTML = orders.map(o => {
    const totalAmt = Number(o.total_amount) || 0;
    const paidAmt = Number(o.paid_amount) || 0;
    const isFullPaid = o.is_paid === 1 || (totalAmt > 0 && paidAmt >= totalAmt);
    const isPartial = !isFullPaid && paidAmt > 0;

    return `
    <tr class="hover:bg-slate-50/80 transition">
      <td class="py-3 px-4 text-xs text-slate-600 whitespace-nowrap tabular-nums">${formatDate(o.order_date)}</td>
      <td class="py-3 px-4 text-xs font-semibold text-slate-900 whitespace-nowrap tabular-nums">${formatDate(o.dispatch_friday)}</td>
      <td class="py-3 px-4">
        <div class="flex items-center gap-2">
          <span class="font-medium text-slate-900">${escapeHtml(o.customer_name)}</span>
          ${o.customer_phone ? `
            <a href="${getWhatsAppUrl(o.customer_phone)}" target="_blank" class="text-emerald-600 hover:text-emerald-700" data-tooltip="Abrir WhatsApp" aria-label="Abrir WhatsApp">${ICONS.chat}</a>
          ` : ''}
        </div>
      </td>
      <td class="py-3 px-4 text-xs font-semibold text-slate-700 whitespace-nowrap tabular-nums">${maskCount(o.total_boxes, ' cx')}</td>
      <td class="py-3 px-4 text-xs font-semibold text-slate-900 whitespace-nowrap tabular-nums">${maskMoney(o.total_amount)}</td>
      <td class="py-3 px-4 whitespace-nowrap">
        <span class="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/70 tabular-nums">
          +${maskMoney(o.total_profit)}
        </span>
      </td>
      <td class="py-3 px-4 whitespace-nowrap">
        <button type="button" onclick="openOrderFromDashboard(${o.id})" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold transition cursor-pointer ${o.is_dispatched === 1 ? 'bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100' : 'bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100'}" data-tooltip="Clique para abrir e gerenciar na aba de Pedidos" aria-label="Abrir pedido para atualizar despacho">
          ${o.is_dispatched === 1 ? ICONS.truck : ICONS.box}
          <span>${o.is_dispatched === 1 ? 'Despachado' : 'A Despachar'}</span>
        </button>
      </td>
      <td class="py-3 px-4 whitespace-nowrap">
        <button type="button" onclick="openOrderFromDashboard(${o.id})" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold transition cursor-pointer ${isFullPaid ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100' : isPartial ? 'bg-amber-50 text-amber-800 border border-amber-300 hover:bg-amber-100' : 'bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100'}" data-tooltip="Clique para abrir e gerenciar na aba de Pedidos" aria-label="Abrir pedido para atualizar pagamento">
          ${isFullPaid ? ICONS.check : ICONS.clock}
          <span>${isFullPaid ? 'Quitado' : isPartial ? `Parcial (${maskMoney(paidAmt)})` : 'Pendente'}</span>
        </button>
      </td>
      <td class="py-3 px-4 whitespace-nowrap text-right">
        <div class="inline-flex items-center gap-1.5">
          <button onclick="openOrderFromDashboard(${o.id})" class="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition" data-tooltip="Editar pedido" aria-label="Editar pedido">
            ${ICONS.edit}
          </button>
          <button onclick="copyOrderList(${o.id})" class="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition" data-tooltip="Copiar lista" aria-label="Copiar lista">
            ${ICONS.copy}
          </button>
        </div>
      </td>
    </tr>
  `;
  }).join('');
}

function openOrderDetails(orderId) {
  closeModal('modalContactProfile');
  closeModal('modalClientOrders');
  switchTab('tab-orders');
  editOrder(orderId);
}

function openModelFromSupplierModal(modelId) {
  closeModal('modalSupplierModels');
  switchTab('tab-models');
  openModelProfile(modelId);
}

function openOrderFromDashboard(orderId) {
  openOrderDetails(orderId);
}

function openOrderFromContactProfile(orderId) {
  openOrderDetails(orderId);
}

// ========================================================
// 2. ORDERS & FRIDAY DISPATCHES
// ========================================================
async function loadOrders() {
  const friday = document.getElementById('orderFilterFriday').value;
  const isPaid = document.getElementById('orderFilterPaid').value;
  const isDispatched = document.getElementById('orderFilterDispatched')?.value || '';

  let url = '/api/orders?';
  if (friday) url += `dispatch_friday=${friday}&`;
  if (isPaid !== '') url += `is_paid=${isPaid}&`;
  if (isDispatched !== '') url += `is_dispatched=${isDispatched}&`;

  try {
    const res = await fetch(url);
    if (!res.ok) return;
    const orders = await res.json();
    state.orders = orders;

    const pendingCount = orders.filter(o => o.is_paid === 0).length;
    document.getElementById('countPendingOrders').textContent = pendingCount;

    renderOrdersGroupedByFriday(orders);
    updateOrderSelectInGenerator();
    loadOrdersForLabels();
  } catch (err) {
    console.error('Error loading orders:', err);
  }
}

function renderOrdersGroupedByFriday(orders) {
  const container = document.getElementById('ordersContainer');
  if (!orders || orders.length === 0) {
    container.innerHTML = `
      <div class="bg-white rounded-xl border border-slate-200 p-12 text-center shadow-xs">
        <p class="text-sm text-slate-500 mb-5">Nenhum pedido encontrado para os filtros selecionados.</p>
        <div class="flex flex-wrap justify-center gap-3">
          <button onclick="openPastOrderModal()" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 transition">
            Cadastrar Pedido Anterior
          </button>
          <button onclick="openNewOrderModal()" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 transition">
            Criar Novo Pedido
          </button>
        </div>
      </div>
    `;
    return;
  }

  const groups = new Map();
  orders.forEach(o => {
    const f = o.dispatch_friday;
    if (!groups.has(f)) groups.set(f, []);
    groups.get(f).push(o);
  });

  const html = Array.from(groups.entries()).map(([fridayDate, list]) => {
    let totalBoxes = 0;
    let totalPairs = 0;
    let dispatchedBoxes = 0;
    let totalVal = 0;
    let totalProfit = 0;
    let unpaidVal = 0;

    list.forEach(o => {
      const b = o.total_boxes || 0;
      const p = o.total_pairs || (b * 12);
      totalBoxes += b;
      totalPairs += p;
      if (o.is_dispatched === 1) dispatchedBoxes += b;
      totalVal += o.total_amount || 0;
      totalProfit += o.total_profit || 0;
      const rem = (o.remaining_amount !== undefined) ? Number(o.remaining_amount) : (o.is_paid === 1 ? 0 : (o.total_amount || 0));
      unpaidVal += Math.max(0, rem);
    });

    const isUpcoming = fridayDate === state.upcomingFriday;
    const isPast = state.upcomingFriday && fridayDate < state.upcomingFriday;

    return `
      <div class="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <!-- Batch Header -->
        <div class="px-5 py-4 bg-slate-50 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-2.5">
            <span class="text-slate-500">${ICONS.calendar}</span>
            <span class="text-sm font-semibold text-slate-900">Despacho: ${formatDate(fridayDate)}</span>
            ${isUpcoming ? '<span class="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-slate-900 text-white">Semana Atual</span>' : ''}
            ${isPast ? '<span class="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-slate-200 text-slate-600">Semana Anterior</span>' : ''}
          </div>
          <div class="flex flex-wrap items-center gap-4 text-xs">
            <span class="text-slate-600">Total: <strong class="text-slate-900 tabular-nums">${totalBoxes} cx (${totalPairs} pares)</strong> <span class="text-slate-500">(${dispatchedBoxes} cx desp.)</span></span>
            <span class="text-slate-600">Faturamento: <strong class="text-slate-900 tabular-nums">${formatCurrency(totalVal)}</strong></span>
            <span class="text-slate-600">Lucro: <strong class="text-emerald-600 tabular-nums">+${formatCurrency(totalProfit)}</strong></span>
            ${unpaidVal > 0
        ? `<span class="font-semibold text-rose-600 tabular-nums">A Receber: ${formatCurrency(unpaidVal)}</span>`
        : '<span class="font-semibold text-emerald-600">100% Pago</span>'}
          </div>
        </div>

        <!-- Batch Orders Table -->
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500 bg-white">
                <th class="py-3 px-3">Cliente</th>
                <th class="py-3 px-3">Itens Vendidos</th>
                <th class="py-3 px-3">Caixas / Pares</th>
                <th class="py-3 px-3">Total</th>
                <th class="py-3 px-3">Lucro</th>
                <th class="py-3 px-3">Despacho</th>
                <th class="py-3 px-3">Pagamento</th>
                <th class="py-3 px-3 text-right">Ações</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 text-sm">
              ${list.map(ord => {
          const itemsSummary = (ord.items || []).map(i => {
            const pairs = i.total_pairs || (i.quantity * (i.pairs_per_grade || 12));
            const gradeText = i.cut_type === 'especial' && i.grade_notes
              ? `esp (${escapeHtml(i.grade_notes)})`
              : `${escapeHtml(i.cut_type)}`;
            return `
                  <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 text-xs border border-slate-200/70 w-fit max-w-full">
                    <strong class="font-semibold text-slate-900 shrink-0">${escapeHtml(i.model_name)}</strong>
                    <span class="text-slate-500 truncate">${escapeHtml(i.color)} · ${gradeText} · ${i.quantity} cx (${pairs}p)</span>
                  </div>
                `;
          }).join('');

          const waUrl = getWhatsAppUrl(ord.customer_phone);

          const paidAmt = Number(ord.paid_amount) || (ord.is_paid === 1 ? Number(ord.total_amount) : 0);
          const totalAmt = Number(ord.total_amount) || 0;
          const remAmt = (ord.remaining_amount !== undefined) ? Number(ord.remaining_amount) : (totalAmt - paidAmt);
          const isFullPaid = ord.payment_status === 'paid' || (ord.is_paid === 1 && remAmt <= 0);
          const isPartial = ord.payment_status === 'partial' || (!isFullPaid && paidAmt > 0);

          return `
                  <tr class="hover:bg-slate-50/70 transition">
                    <td class="py-3.5 px-3 whitespace-nowrap">
                      <div class="flex items-center gap-2.5">
                        <img src="${escapeHtml(ord.customer_photo || '/assets/client1.svg')}" class="w-9 h-9 rounded-full object-cover border border-slate-200 bg-slate-100 shrink-0" alt="">
                        <div class="min-w-0">
                          <div class="font-semibold text-slate-900 text-sm truncate max-w-[180px]" data-tooltip="${escapeHtml(ord.customer_name)}">${escapeHtml(ord.customer_name)}</div>
                          <div class="text-xs text-slate-500 flex items-center gap-1.5 mt-0.5">
                            <span>${escapeHtml(ord.customer_phone || 'Sem telefone')}</span>
                            ${ord.customer_phone ? `<a href="${waUrl}" target="_blank" class="text-emerald-600 hover:text-emerald-700" data-tooltip="Abrir WhatsApp" aria-label="Abrir WhatsApp">${ICONS.chat}</a>` : ''}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td class="py-3.5 px-3 min-w-[260px]">
                      <div class="${(ord.items && ord.items.length >= 4) ? 'grid grid-cols-1 xl:grid-cols-2 gap-1' : 'flex flex-col gap-1'}">
                        ${itemsSummary || '<span class="text-xs text-slate-500">Sem itens</span>'}
                      </div>
                      ${ord.notes ? `<div class="text-xs text-slate-500 mt-1 truncate max-w-lg" data-tooltip="${escapeHtml(ord.notes)}">Obs: ${escapeHtml(ord.notes)}</div>` : ''}
                      <div class="mt-1.5 flex flex-wrap items-center gap-1.5">
                        <button type="button" onclick="toggleOrderListStatus(${ord.id})" class="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold transition cursor-pointer ${ord.list_generated === 1 ? 'bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200' : 'bg-indigo-50 text-indigo-700 border border-indigo-200/80 hover:bg-indigo-100'}" data-tooltip="Clique para alternar se a lista já foi feita" aria-label="Clique para alternar se a lista já foi feita">
                          <span>${ord.list_generated === 1 ? 'Lista feita' : 'Lista pendente'}</span>
                        </button>
                        <button type="button" onclick="toggleOrderLabelStatus(${ord.id})" class="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold transition cursor-pointer ${ord.label_generated === 1 ? 'bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200' : 'bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100'}" data-tooltip="Clique para alternar se a etiqueta Zebra já foi tirada" aria-label="Clique para alternar se a etiqueta Zebra já foi tirada">
                          <span>${ord.label_generated === 1 ? 'Etiqueta feita' : 'Etiqueta pendente'}</span>
                        </button>
                        ${ord.payments_count ? `<span class="text-[10px] text-slate-400 font-medium">${ord.payments_count} depósitos</span>` : ''}
                      </div>
                    </td>
                    <td class="py-3.5 px-3 whitespace-nowrap tabular-nums">
                      <div class="font-semibold text-slate-800">${ord.total_boxes} cx</div>
                      <div class="text-[11px] text-slate-500">${ord.total_pairs || (ord.total_boxes * 12)} pares</div>
                    </td>
                    <td class="py-3.5 px-3 font-semibold text-slate-900 whitespace-nowrap tabular-nums">${formatCurrency(ord.total_amount)}</td>
                    <td class="py-3.5 px-3 whitespace-nowrap">
                      <span class="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/70 tabular-nums">
                        +${formatCurrency(ord.total_profit)}
                      </span>
                    </td>
                    <td class="py-3.5 px-3 whitespace-nowrap">
                      <button type="button" onclick="toggleOrderDispatched(${ord.id})" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold transition cursor-pointer ${ord.is_dispatched === 1 ? 'bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100' : 'bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100'}" data-tooltip="Alternar status do despacho" aria-label="Alternar status do despacho">
                        ${ord.is_dispatched === 1 ? ICONS.truck : ICONS.box}
                        <span>${ord.is_dispatched === 1 ? 'Despachado' : 'A Despachar'}</span>
                      </button>
                    </td>
                    <td class="py-3.5 px-3 whitespace-nowrap">
                      ${isFullPaid ? `
                        <button type="button" onclick="openOrderPaymentsModal(${ord.id})" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 transition cursor-pointer" data-tooltip="Ver depósitos / gerenciar pagamentos">
                          ${ICONS.check}
                          <span>Quitado</span>
                        </button>
                      ` : isPartial ? `
                        <button type="button" onclick="openOrderPaymentsModal(${ord.id})" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-300 hover:bg-amber-100 transition cursor-pointer" data-tooltip="Ver depósitos / registrar pagamento parcial">
                          ${ICONS.clock}
                          <span>Parcial (${formatCurrency(paidAmt)})</span>
                        </button>
                      ` : `
                        <button type="button" onclick="openOrderPaymentsModal(${ord.id})" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100 transition cursor-pointer" data-tooltip="Registrar depósito / quitar">
                          ${ICONS.clock}
                          <span>Pendente</span>
                        </button>
                      `}
                    </td>
                    <td class="py-3.5 px-3 whitespace-nowrap text-right">
                      <div class="inline-flex items-center gap-0.5">
                        <button onclick="openOrderPaymentsModal(${ord.id})" class="p-1.5 rounded-lg text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 transition" data-tooltip="Gerenciar pagamentos e depósitos" aria-label="Gerenciar pagamentos e depósitos">
                          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                        </button>
                        <button onclick="openLabelForOrder(${ord.id})" class="p-1.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition" data-tooltip="Gerar etiqueta de envio" aria-label="Gerar etiqueta de envio">${ICONS.printer}</button>
                        <button onclick="editOrder(${ord.id})" class="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition" data-tooltip="Editar pedido" aria-label="Editar pedido">${ICONS.edit}</button>
                        <button onclick="copyOrderList(${ord.id})" class="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition" data-tooltip="Copiar lista" aria-label="Copiar lista">${ICONS.copy}</button>
                        <button onclick="sendOrderWhatsApp(${ord.id})" class="p-1.5 rounded-lg text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 transition" data-tooltip="Enviar lista no WhatsApp" aria-label="Enviar lista no WhatsApp">${ICONS.chat}</button>
                        <button onclick="deleteOrder(${ord.id})" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition" data-tooltip="Excluir pedido" aria-label="Excluir pedido">${ICONS.trash}</button>
                      </div>
                    </td>
                  </tr>
                `;
        }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = html;
}

async function toggleOrderPaid(orderId) {
  try {
    const res = await fetch(`/api/orders/${orderId}/toggle-paid`, { method: 'PATCH' });
    if (res.ok) {
      const data = await res.json();
      showToast(data.is_paid === 1 ? 'Pedido marcado como Pago.' : 'Pedido marcado como Pendente.');
      await loadOrders();
      await loadDashboard();
    }
  } catch (err) {
    showToast('Erro ao alternar status de pagamento.', 'error');
  }
}

async function toggleOrderDispatched(orderId) {
  try {
    const res = await fetch(`/api/orders/${orderId}/toggle-dispatched`, { method: 'PATCH' });
    if (res.ok) {
      const data = await res.json();
      const deducted = data.stock_deduction && !data.stock_deduction.skipped && data.stock_deduction.deducted_items > 0;
      showToast(
        data.is_dispatched === 1
          ? (deducted ? 'Pedido marcado como Despachado e baixado do estoque.' : 'Pedido marcado como Despachado.')
          : 'Pedido marcado como Aguardando Despacho.'
      );
      await loadOrders();
      await loadDashboard();
      if (deducted) {
        await loadStock({ silent: true });
      }
    }
  } catch (err) {
    showToast('Erro ao alternar status do despacho.', 'error');
  }
}

// ========================================================
// ORDER PAYMENTS & DEPOSITS (PAGAMENTOS PARCIAIS & COMPROVANTES)
// ========================================================
let currentOrderPaymentsSummary = null;
let paymentReceiptBase64 = null;
let paymentReceiptFileName = '';

async function openOrderPaymentsModal(orderId) {
  try {
    const res = await fetch(`/api/orders/${orderId}/payments`);
    if (!res.ok) {
      showToast('Erro ao buscar pagamentos do pedido.', 'error');
      return;
    }
    const summary = await res.json();
    currentOrderPaymentsSummary = summary;

    const order = (state.orders || []).find(o => Number(o.id) === Number(orderId)) || {};
    const customerName = order.customer_name || 'Cliente';
    const customerPhone = order.customer_phone || '';

    const orderIdEl = document.getElementById('paymentOrderId');
    if (orderIdEl) orderIdEl.value = orderId;
    const titleEl = document.getElementById('paymentModalTitle');
    if (titleEl) titleEl.textContent = `Pagamentos do Pedido #${orderId}`;
    const subTitleEl = document.getElementById('paymentModalSubtitle');
    if (subTitleEl) subTitleEl.textContent = `Cliente: ${customerName}${customerPhone ? ` (${customerPhone})` : ''}`;

    const total = Number(summary.total_amount) || 0;
    const paid = Number(summary.paid_amount) || 0;
    const remaining = Number(summary.remaining_amount) || 0;

    const totalEl = document.getElementById('paySummaryTotal');
    if (totalEl) totalEl.textContent = formatCurrency(total);
    const paidEl = document.getElementById('paySummaryPaid');
    if (paidEl) paidEl.textContent = formatCurrency(paid);
    const remEl = document.getElementById('paySummaryRemaining');
    if (remEl) remEl.textContent = formatCurrency(remaining);

    const remBox = document.getElementById('paySummaryRemainingBox');
    if (remBox) {
      if (remaining <= 0) {
        remBox.className = 'p-3 rounded-xl bg-emerald-50/80 border border-emerald-200';
        const label = remBox.querySelector('.text-\\[11px\\]');
        if (label) label.className = 'text-[11px] font-semibold text-emerald-700 uppercase';
        if (remEl) remEl.className = 'text-base font-bold text-emerald-700 tabular-nums mt-0.5';
      } else {
        remBox.className = 'p-3 rounded-xl bg-rose-50/80 border border-rose-200';
        const label = remBox.querySelector('.text-\\[11px\\]');
        if (label) label.className = 'text-[11px] font-semibold text-rose-700 uppercase';
        if (remEl) remEl.className = 'text-base font-bold text-rose-700 tabular-nums mt-0.5';
      }
    }

    const pct = total > 0 ? Math.min(100, Math.round((paid / total) * 100)) : (paid > 0 ? 100 : 0);
    const progressPercentEl = document.getElementById('payProgressPercent');
    const progressBarEl = document.getElementById('payProgressBar');
    if (progressPercentEl) progressPercentEl.textContent = `${pct}% ${remaining <= 0 ? '(Quitado)' : ''}`;
    if (progressBarEl) progressBarEl.style.width = `${pct}%`;

    // Reset payment form fields
    const amountInput = document.getElementById('paymentAmountInput');
    if (amountInput) amountInput.value = remaining > 0 ? remaining.toFixed(2) : '';
    const dateInput = document.getElementById('paymentDateInput');
    if (dateInput) dateInput.value = new Date().toISOString().substring(0, 10);
    const notesInput = document.getElementById('paymentNotesInput');
    if (notesInput) notesInput.value = '';
    const methodSelect = document.getElementById('paymentMethodSelect');
    if (methodSelect) methodSelect.value = 'Pix';

    clearPaymentReceiptFile();

    // Render payment history
    renderOrderPaymentsHistory(summary.payments || []);

    openModal('modalOrderPayments');
  } catch (err) {
    console.error('Erro ao abrir pagamentos:', err);
    showToast('Erro ao carregar pagamentos do pedido.', 'error');
  }
}

function renderOrderPaymentsHistory(payments) {
  const listEl = document.getElementById('paymentsHistoryList');
  const countBadge = document.getElementById('paymentsCountBadge');
  if (!listEl) return;

  if (countBadge) {
    countBadge.textContent = `${payments.length} ${payments.length === 1 ? 'depósito registrado' : 'depósitos registrados'}`;
  }

  if (!payments || payments.length === 0) {
    listEl.innerHTML = `
      <div class="p-4 rounded-xl border border-dashed border-slate-200 text-center text-xs text-slate-500">
        Nenhum depósito registrado ainda. Utilize o formulário acima para registrar depósitos parciais ou quitação.
      </div>
    `;
    return;
  }

  listEl.innerHTML = payments.map((pay, idx) => {
    const hasReceipt = Boolean(pay.receipt_url);
    return `
      <div class="p-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50/50 flex items-center justify-between gap-3 transition">
        <div class="flex items-center gap-3 min-w-0">
          <div class="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-xs shrink-0">
            #${idx + 1}
          </div>
          <div class="min-w-0">
            <div class="flex items-center gap-2">
              <span class="text-sm font-bold text-slate-900 tabular-nums">${formatCurrency(pay.amount)}</span>
              <span class="px-2 py-0.5 rounded text-[10px] font-semibold uppercase bg-slate-100 text-slate-600">${escapeHtml(pay.payment_method || 'Pix')}</span>
            </div>
            <div class="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5">
              <span>${formatDate(pay.payment_date || '')}</span>
              ${pay.notes ? `<span>· ${escapeHtml(pay.notes)}</span>` : ''}
            </div>
          </div>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          ${hasReceipt ? `
            <button type="button" onclick="zoomImage('${escapeHtml(pay.receipt_url)}')" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 transition" data-tooltip="Ver foto do comprovante">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
              <span>Comprovante</span>
            </button>
          ` : `
            <span class="text-[11px] text-slate-400 italic">Sem foto</span>
          `}
          <button type="button" onclick="handleDeleteOrderPayment(${pay.id})" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition" data-tooltip="Excluir este depósito" aria-label="Excluir este depósito">
            ${ICONS.trash}
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function handlePaymentReceiptFile(event) {
  const file = event.target.files[0];
  if (!file) return;

  paymentReceiptFileName = file.name;
  const reader = new FileReader();
  reader.onload = (e) => {
    paymentReceiptBase64 = e.target.result;
    const previewBox = document.getElementById('paymentReceiptPreviewBox');
    const previewImg = document.getElementById('paymentReceiptPreviewImg');
    const filenameEl = document.getElementById('paymentReceiptFilename');
    const removeBtn = document.getElementById('btnRemovePaymentReceipt');
    const btnText = document.getElementById('paymentReceiptBtnText');

    if (previewImg) previewImg.src = paymentReceiptBase64;
    if (filenameEl) filenameEl.textContent = file.name;
    if (previewBox) previewBox.classList.remove('hidden');
    if (removeBtn) removeBtn.classList.remove('hidden');
    if (btnText) btnText.textContent = 'Trocar Comprovante';
  };
  reader.readAsDataURL(file);
}

function clearPaymentReceiptFile() {
  paymentReceiptBase64 = null;
  paymentReceiptFileName = '';
  const fileInput = document.getElementById('paymentReceiptFileInput');
  if (fileInput) fileInput.value = '';
  const previewBox = document.getElementById('paymentReceiptPreviewBox');
  if (previewBox) previewBox.classList.add('hidden');
  const removeBtn = document.getElementById('btnRemovePaymentReceipt');
  if (removeBtn) removeBtn.classList.add('hidden');
  const btnText = document.getElementById('paymentReceiptBtnText');
  if (btnText) btnText.textContent = '+ Anexar Comprovante';
}

async function handleRegisterOrderPayment(event) {
  event.preventDefault();
  if (!validateFormFields(event.currentTarget || event.target)) return;
  const orderId = document.getElementById('paymentOrderId').value;
  const amount = parseFloat(document.getElementById('paymentAmountInput').value);
  const paymentDate = document.getElementById('paymentDateInput').value;
  const paymentMethod = document.getElementById('paymentMethodSelect').value;
  const notes = document.getElementById('paymentNotesInput').value.trim();

  if (!amount || isNaN(amount) || amount <= 0) {
    showToast('Informe um valor de depósito válido.', 'error');
    return;
  }

  const btn = document.getElementById('btnSubmitPayment');
  if (btn) btn.disabled = true;

  try {
    const res = await fetch(`/api/orders/${orderId}/payments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        amount,
        payment_date: paymentDate,
        payment_method: paymentMethod,
        notes,
        receipt_data: paymentReceiptBase64,
        filename: paymentReceiptFileName
      })
    });

    if (res.ok) {
      showToast('Depósito registrado com sucesso!');
      await loadOrders();
      await loadDashboard();
      await openOrderPaymentsModal(orderId);
    } else {
      const err = await res.json();
      showToast(err.error || 'Erro ao registrar pagamento.', 'error');
    }
  } catch (err) {
    console.error('Erro ao registrar pagamento:', err);
    showToast('Erro de conexão ao salvar depósito.', 'error');
  } finally {
    if (btn) btn.disabled = false;
  }
}

async function handleDeleteOrderPayment(paymentId) {
  const ok = await openConfirmModal({
    title: 'Excluir depósito',
    message: 'Deseja realmente excluir este depósito?',
    confirmText: 'Excluir Depósito',
    danger: true
  });
  if (!ok) return;
  const orderId = document.getElementById('paymentOrderId').value;

  try {
    const res = await fetch(`/api/payments/${paymentId}`, { method: 'DELETE' });
    if (res.ok) {
      showToast('Depósito excluído.');
      await loadOrders();
      await loadDashboard();
      if (orderId) {
        await openOrderPaymentsModal(orderId);
      }
    } else {
      const err = await res.json();
      showToast(err.error || 'Erro ao excluir pagamento.', 'error');
    }
  } catch (err) {
    console.error('Erro ao excluir pagamento:', err);
    showToast('Erro de conexão.', 'error');
  }
}

function sendOrderPaymentWhatsApp() {
  if (!currentOrderPaymentsSummary) return;
  const orderId = currentOrderPaymentsSummary.order_id;
  const order = (state.orders || []).find(o => Number(o.id) === Number(orderId));
  if (!order) return;

  const total = Number(currentOrderPaymentsSummary.total_amount) || 0;
  const paid = Number(currentOrderPaymentsSummary.paid_amount) || 0;
  const remaining = Number(currentOrderPaymentsSummary.remaining_amount) || 0;
  const isPaid = remaining <= 0;

  const lines = [
    `*RECIBO DE PAGAMENTO — SNEAKERFLOW*`,
    `Pedido: #${orderId}`,
    `Cliente: ${order.customer_name || ''}`,
    `Data do Despacho: ${formatDate(order.dispatch_friday || '')}`,
    `--------------------------------`,
    `Total do Pedido: ${formatCurrency(total)}`,
    `Total Pago: ${formatCurrency(paid)}`,
    `Saldo Restante: ${formatCurrency(remaining)}`,
    `Status: ${isPaid ? 'QUITADO (100% PAGO)' : 'PAGAMENTO PARCIAL'}`
  ];

  if (currentOrderPaymentsSummary.payments && currentOrderPaymentsSummary.payments.length > 0) {
    lines.push(`--------------------------------`);
    lines.push(`*Histórico de Depósitos:*`);
    currentOrderPaymentsSummary.payments.forEach((p, i) => {
      lines.push(`${i + 1}. ${formatDate(p.payment_date || '')}: ${formatCurrency(p.amount)} (${p.payment_method || 'Pix'})${p.notes ? ` - ${p.notes}` : ''}`);
    });
  }

  lines.push(`--------------------------------`);
  lines.push(`Obrigado pela preferência!`);

  const text = encodeURIComponent(lines.join('\n'));
  const phone = (order.customer_phone || '').replace(/\D/g, '');
  if (!phone) {
    showToast('Cliente não possui telefone cadastrado.', 'error');
    return;
  }
  window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
}

async function patchOrderFlagStatus(orderId, endpoint, field, explicitValue) {
  if (!orderId) return null;
  try {
    const body = explicitValue !== undefined ? { [field]: explicitValue } : {};
    const res = await fetch(`/api/orders/${orderId}/${endpoint}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    if (res.ok) return await res.json();
  } catch (err) {
    console.error(`Erro ao atualizar ${field}:`, err);
  }
  return null;
}

async function markOrderListGenerated(orderId, status = 1) {
  const data = await patchOrderFlagStatus(orderId, 'list-status', 'list_generated', status);
  if (!data) return false;
  await Promise.all([loadPendingListOrders(), loadOrders()]);
  return true;
}

async function toggleOrderListStatus(orderId) {
  const data = await patchOrderFlagStatus(orderId, 'list-status', 'list_generated', undefined);
  if (!data) {
    showToast('Erro ao alternar status da lista.', 'error');
    return;
  }
  showToast(data.list_generated === 1 ? 'Lista marcada como feita.' : 'Pedido devolvido para pendentes de lista.');
  await Promise.all([loadPendingListOrders(), loadOrders()]);
}

async function markOrderLabelGenerated(orderId, status = 1) {
  const data = await patchOrderFlagStatus(orderId, 'label-status', 'label_generated', status);
  if (!data) return false;
  await Promise.all([loadOrdersForLabels(), loadOrders()]);
  return true;
}

async function toggleOrderLabelStatus(orderId) {
  const data = await patchOrderFlagStatus(orderId, 'label-status', 'label_generated', undefined);
  if (!data) {
    showToast('Erro ao alternar status da etiqueta.', 'error');
    return;
  }
  showToast(data.label_generated === 1 ? 'Etiqueta Zebra marcada como tirada.' : 'Pedido devolvido para etiquetas pendentes.');
  await Promise.all([loadOrdersForLabels(), loadOrders()]);
}

async function markCurrentLabelOrderDone() {
  const sel = document.getElementById('labelOrderSelect');
  const orderId = sel ? Number(sel.value) : 0;
  if (!orderId) return;
  const ok = await markOrderLabelGenerated(orderId, 1);
  if (ok) {
    if (sel) sel.value = '';
    currentLabelOrderCustomerName = '';
    currentLabelOrderCustomerId = null;
    document.getElementById('labelOrderClientHint')?.classList.add('hidden');
    showToast(`Etiqueta do Pedido #${orderId} marcada como tirada.`);
  }
}

async function deleteOrder(orderId) {
  const ok = await openConfirmModal({
    title: 'Excluir pedido',
    message: `Deseja realmente excluir o Pedido #${orderId}?`,
    confirmText: 'Excluir Pedido',
    danger: true
  });
  if (!ok) return;
  try {
    const res = await fetch(`/api/orders/${orderId}`, { method: 'DELETE' });
    if (res.ok) {
      showToast('Pedido excluído com sucesso.');
      await loadOrders();
      await loadPendingListOrders();
      await loadDashboard();
      await loadFridaysInfo();
    }
  } catch (err) {
    showToast('Erro ao excluir pedido.', 'error');
  }
}

// --- ORDER MODAL (CREATE / PAST / EDIT) ---
function openNewOrderModal() {
  document.getElementById('orderEditId').value = '';
  document.getElementById('modalNewOrderTitle').textContent = 'Novo Pedido de Despacho';
  document.getElementById('btnSubmitOrder').textContent = 'Salvar Pedido';

  document.getElementById('orderDispatchFriday').value = state.upcomingFriday || '';
  document.getElementById('orderDate').value = new Date().toISOString().split('T')[0];
  document.getElementById('orderDispatchStatus').value = '0';
  document.getElementById('orderPaymentStatus').value = '0';
  onOrderPaymentStatusChange();
  document.getElementById('orderNotes').value = '';
  const discountEl = document.getElementById('orderDiscount');
  if (discountEl) discountEl.value = '0.00';

  populateClientSelect();

  const container = document.getElementById('orderItemsTableContainer');
  container.innerHTML = '';
  addOrderItemRow();

  recalcOrderTotals();
  openModal('modalNewOrder');
}

function openPastOrderModal() {
  document.getElementById('orderEditId').value = '';
  document.getElementById('modalNewOrderTitle').textContent = 'Cadastrar Pedido Anterior (Já Despachado)';
  document.getElementById('btnSubmitOrder').textContent = 'Salvar Pedido Anterior';

  const pastFriday = state.lastFriday || (state.quickDates ? state.quickDates.lastFriday : '');
  document.getElementById('orderDispatchFriday').value = pastFriday;
  document.getElementById('orderDate').value = pastFriday;
  document.getElementById('orderDispatchStatus').value = '1';
  document.getElementById('orderPaymentStatus').value = '0';
  onOrderPaymentStatusChange();
  document.getElementById('orderNotes').value = 'Pedido da semana anterior já despachado';
  const pastDiscountEl = document.getElementById('orderDiscount');
  if (pastDiscountEl) pastDiscountEl.value = '0.00';

  populateClientSelect();

  const container = document.getElementById('orderItemsTableContainer');
  container.innerHTML = '';
  addOrderItemRow();

  recalcOrderTotals();
  openModal('modalNewOrder');
}

function setOrderTemplate(type) {
  if (type === 'past_week') {
    const pastFriday = state.lastFriday || (state.quickDates ? state.quickDates.lastFriday : '');
    document.getElementById('orderDispatchFriday').value = pastFriday;
    document.getElementById('orderDate').value = pastFriday;
    document.getElementById('orderDispatchStatus').value = '1';
    showToast('Datas preenchidas para a semana passada (Despachado).');
  } else if (type === 'current_week') {
    document.getElementById('orderDispatchFriday').value = state.upcomingFriday || '';
    document.getElementById('orderDate').value = new Date().toISOString().split('T')[0];
    document.getElementById('orderDispatchStatus').value = '0';
    showToast('Datas preenchidas para o despacho desta semana.');
  } else if (type === 'next_week') {
    if (state.upcomingFriday) {
      const d = new Date(state.upcomingFriday + 'T12:00:00');
      d.setDate(d.getDate() + 7);
      const nextNextFriday = d.toISOString().split('T')[0];
      document.getElementById('orderDispatchFriday').value = nextNextFriday;
      document.getElementById('orderDispatchStatus').value = '0';
      showToast(`Despacho definido para ${formatDate(nextNextFriday)}.`);
    }
  }
}

// ========================================================
// COMBOBOX: CLIENTE DO PEDIDO (BUSCA FLUTUANTE UNIFICADA)
// ========================================================
function populateClientSelect(selectedId = null) {
  const hiddenInput = document.getElementById('orderCustomerSelect');
  const searchInput = document.getElementById('orderCustomerSearchInput');
  const clearBtn = document.getElementById('orderCustomerClearBtn');

  if (!hiddenInput || !searchInput) return;

  if (selectedId) {
    const clients = (state.contacts || []).filter(c => c.type === 'cliente');
    const found = clients.find(c => Number(c.id) === Number(selectedId));
    if (found) {
      hiddenInput.value = found.id;
      searchInput.value = `${found.name}${found.phone ? ` (${found.phone})` : ''}`;
      if (clearBtn) clearBtn.classList.remove('hidden');
    } else {
      hiddenInput.value = selectedId;
      searchInput.value = `Cliente #${selectedId}`;
      if (clearBtn) clearBtn.classList.remove('hidden');
    }
  } else {
    hiddenInput.value = '';
    searchInput.value = '';
    if (clearBtn) clearBtn.classList.add('hidden');
  }

  closeCustomerDropdown();
}

function openCustomerDropdown() {
  const searchInput = document.getElementById('orderCustomerSearchInput');
  const query = searchInput ? searchInput.value : '';
  filterCustomerDropdown(query);
  const listEl = document.getElementById('orderCustomerDropdownList');
  if (listEl) listEl.classList.remove('hidden');
}

function closeCustomerDropdown() {
  const listEl = document.getElementById('orderCustomerDropdownList');
  if (listEl) listEl.classList.add('hidden');
}

function filterCustomerDropdown(query = '') {
  const listEl = document.getElementById('orderCustomerDropdownList');
  if (!listEl) return;

  const hiddenInput = document.getElementById('orderCustomerSelect');
  const currentId = hiddenInput ? hiddenInput.value : '';
  const clients = (state.contacts || []).filter(c => c.type === 'cliente');

  const q = (query || '').trim().toLowerCase();
  // If the query exactly matches the current selected client's display text, show all
  const currentClient = clients.find(c => Number(c.id) === Number(currentId));
  const currentDisplay = currentClient ? `${currentClient.name}${currentClient.phone ? ` (${currentClient.phone})` : ''}`.toLowerCase() : '';

  const isMatchingSelection = currentDisplay && q === currentDisplay;
  const filtered = (!q || isMatchingSelection)
    ? clients
    : clients.filter(c => (c.name || '').toLowerCase().includes(q) || (c.phone || '').toLowerCase().includes(q));

  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="p-3 text-center text-xs text-slate-500">Nenhum cliente encontrado.</div>`;
  } else {
    const displayList = filtered.slice(0, 50);
    const itemsHtml = displayList.map(c => {
      const isSelected = currentId && Number(currentId) === Number(c.id);
      return `
        <div onclick="selectCustomer(${c.id})" class="px-3.5 py-2.5 hover:bg-slate-100 cursor-pointer flex items-center justify-between ${isSelected ? 'bg-slate-100 font-semibold' : ''}">
          <div class="min-w-0 pr-2">
            <span class="block text-xs font-semibold text-slate-900 truncate">${escapeHtml(c.name)}</span>
            ${c.phone ? `<span class="block text-[11px] text-slate-500 truncate mt-0.5">${escapeHtml(c.phone)}</span>` : ''}
          </div>
          ${isSelected ? `<svg class="w-4 h-4 text-slate-900 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>` : ''}
        </div>
      `;
    }).join('');

    const moreHtml = filtered.length > 50
      ? `<div class="p-2 text-center text-[11px] text-slate-400 bg-slate-50 font-medium">Mostrando 50 de ${filtered.length} clientes · Digite para refinar</div>`
      : '';

    listEl.innerHTML = itemsHtml + moreHtml;
  }
  listEl.classList.remove('hidden');
}

function selectCustomer(id) {
  const clients = (state.contacts || []).filter(c => c.type === 'cliente');
  const found = clients.find(c => Number(c.id) === Number(id));
  const hiddenInput = document.getElementById('orderCustomerSelect');
  const searchInput = document.getElementById('orderCustomerSearchInput');
  const clearBtn = document.getElementById('orderCustomerClearBtn');

  if (found) {
    if (hiddenInput) hiddenInput.value = found.id;
    if (searchInput) searchInput.value = `${found.name}${found.phone ? ` (${found.phone})` : ''}`;
    if (clearBtn) clearBtn.classList.remove('hidden');
  }
  closeCustomerDropdown();
}

function clearCustomerSelection() {
  const hiddenInput = document.getElementById('orderCustomerSelect');
  const searchInput = document.getElementById('orderCustomerSearchInput');
  const clearBtn = document.getElementById('orderCustomerClearBtn');

  if (hiddenInput) hiddenInput.value = '';
  if (searchInput) {
    searchInput.value = '';
    searchInput.focus();
  }
  if (clearBtn) clearBtn.classList.add('hidden');
  openCustomerDropdown();
}

// Backward compatibility stub
function filterCustomerSelect(query = '', selectedId = null) {
  populateClientSelect(selectedId);
}

// ========================================================
// COMBOBOX: FORNECEDOR EM NOVO MODELO
// ========================================================
function populateModelSupplier(selectedId = null) {
  const hiddenInput = document.getElementById('modelSupplierSelect');
  const searchInput = document.getElementById('modelSupplierSearchInput');
  const clearBtn = document.getElementById('modelSupplierClearBtn');

  if (!hiddenInput || !searchInput) return;

  if (selectedId) {
    const suppliers = (state.contacts || []).filter(c => c.type === 'fornecedor');
    const found = suppliers.find(s => Number(s.id) === Number(selectedId));
    if (found) {
      hiddenInput.value = found.id;
      searchInput.value = `${found.name}${found.phone ? ` (${found.phone})` : ''}`;
      if (clearBtn) clearBtn.classList.remove('hidden');
    } else {
      hiddenInput.value = selectedId;
      searchInput.value = `Fornecedor #${selectedId}`;
      if (clearBtn) clearBtn.classList.remove('hidden');
    }
  } else {
    hiddenInput.value = '';
    searchInput.value = '';
    if (clearBtn) clearBtn.classList.add('hidden');
  }

  closeModelSupplierDropdown();
}

function openModelSupplierDropdown() {
  const searchInput = document.getElementById('modelSupplierSearchInput');
  const query = searchInput ? searchInput.value : '';
  filterModelSupplierDropdown(query);
  const listEl = document.getElementById('modelSupplierDropdownList');
  if (listEl) listEl.classList.remove('hidden');
}

function closeModelSupplierDropdown() {
  const listEl = document.getElementById('modelSupplierDropdownList');
  if (listEl) listEl.classList.add('hidden');
}

function filterModelSupplierDropdown(query = '') {
  const listEl = document.getElementById('modelSupplierDropdownList');
  if (!listEl) return;

  const hiddenInput = document.getElementById('modelSupplierSelect');
  const currentId = hiddenInput ? hiddenInput.value : '';
  const suppliers = (state.contacts || []).filter(c => c.type === 'fornecedor');

  const q = (query || '').trim().toLowerCase();
  const currentSupplier = suppliers.find(s => Number(s.id) === Number(currentId));
  const currentDisplay = currentSupplier ? `${currentSupplier.name}${currentSupplier.phone ? ` (${currentSupplier.phone})` : ''}`.toLowerCase() : '';

  const isMatchingSelection = currentDisplay && q === currentDisplay;
  const filtered = (!q || isMatchingSelection)
    ? suppliers
    : suppliers.filter(s => (s.name || '').toLowerCase().includes(q) || (s.phone || '').toLowerCase().includes(q));

  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="p-3 text-center text-xs text-slate-500">Nenhum fornecedor encontrado.</div>`;
  } else {
    const displayList = filtered.slice(0, 50);
    const itemsHtml = displayList.map(s => {
      const isSelected = currentId && Number(currentId) === Number(s.id);
      return `
        <div onclick="selectModelSupplier(${s.id})" class="px-3.5 py-2.5 hover:bg-slate-100 cursor-pointer flex items-center justify-between ${isSelected ? 'bg-slate-100 font-semibold' : ''}">
          <div class="min-w-0 pr-2">
            <span class="block text-xs font-semibold text-slate-900 truncate">${escapeHtml(s.name)}</span>
            ${s.phone ? `<span class="block text-[11px] text-slate-500 truncate mt-0.5">${escapeHtml(s.phone)}</span>` : ''}
          </div>
          ${isSelected ? `<svg class="w-4 h-4 text-slate-900 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>` : ''}
        </div>
      `;
    }).join('');

    const moreHtml = filtered.length > 50
      ? `<div class="p-2 text-center text-[11px] text-slate-400 bg-slate-50 font-medium">Mostrando 50 de ${filtered.length} fornecedores · Digite para refinar</div>`
      : '';

    listEl.innerHTML = itemsHtml + moreHtml;
  }
  listEl.classList.remove('hidden');
}

function selectModelSupplier(id) {
  const suppliers = (state.contacts || []).filter(c => c.type === 'fornecedor');
  const found = suppliers.find(s => Number(s.id) === Number(id));
  const hiddenInput = document.getElementById('modelSupplierSelect');
  const searchInput = document.getElementById('modelSupplierSearchInput');
  const clearBtn = document.getElementById('modelSupplierClearBtn');

  if (found) {
    if (hiddenInput) hiddenInput.value = found.id;
    if (searchInput) searchInput.value = `${found.name}${found.phone ? ` (${found.phone})` : ''}`;
    if (clearBtn) clearBtn.classList.remove('hidden');
  }
  closeModelSupplierDropdown();
  if (typeof saveNewModelDraft === 'function') saveNewModelDraft();
}

function clearModelSupplierSelection() {
  const hiddenInput = document.getElementById('modelSupplierSelect');
  const searchInput = document.getElementById('modelSupplierSearchInput');
  const clearBtn = document.getElementById('modelSupplierClearBtn');

  if (hiddenInput) hiddenInput.value = '';
  if (searchInput) {
    searchInput.value = '';
    searchInput.focus();
  }
  if (clearBtn) clearBtn.classList.add('hidden');
  if (typeof saveNewModelDraft === 'function') saveNewModelDraft();
  openModelSupplierDropdown();
}

function filterModelSupplierSelect(query = '') {
  populateModelSupplier();
}

// ========================================================
// COMBOBOX: FORNECEDOR EM VINCULAR FORNECEDOR
// ========================================================
function populateLinkSupplier(selectedId = null) {
  const hiddenInput = document.getElementById('linkSupplierSelect');
  const searchInput = document.getElementById('linkSupplierSearchInput');
  const clearBtn = document.getElementById('linkSupplierClearBtn');

  if (!hiddenInput || !searchInput) return;

  if (selectedId) {
    const suppliers = (state.contacts || []).filter(c => c.type === 'fornecedor');
    const found = suppliers.find(s => Number(s.id) === Number(selectedId));
    if (found) {
      hiddenInput.value = found.id;
      searchInput.value = `${found.name}${found.phone ? ` (${found.phone})` : ''}`;
      if (clearBtn) clearBtn.classList.remove('hidden');
    } else {
      hiddenInput.value = selectedId;
      searchInput.value = `Fornecedor #${selectedId}`;
      if (clearBtn) clearBtn.classList.remove('hidden');
    }
  } else {
    hiddenInput.value = '';
    searchInput.value = '';
    if (clearBtn) clearBtn.classList.add('hidden');
  }

  closeLinkSupplierDropdown();
}

function openLinkSupplierDropdown() {
  const searchInput = document.getElementById('linkSupplierSearchInput');
  const query = searchInput ? searchInput.value : '';
  filterLinkSupplierDropdown(query);
  const listEl = document.getElementById('linkSupplierDropdownList');
  if (listEl) listEl.classList.remove('hidden');
}

function closeLinkSupplierDropdown() {
  const listEl = document.getElementById('linkSupplierDropdownList');
  if (listEl) listEl.classList.add('hidden');
}

function filterLinkSupplierDropdown(query = '') {
  const listEl = document.getElementById('linkSupplierDropdownList');
  if (!listEl) return;

  const hiddenInput = document.getElementById('linkSupplierSelect');
  const currentId = hiddenInput ? hiddenInput.value : '';
  const suppliers = (state.contacts || []).filter(c => c.type === 'fornecedor');

  const q = (query || '').trim().toLowerCase();
  const currentSupplier = suppliers.find(s => Number(s.id) === Number(currentId));
  const currentDisplay = currentSupplier ? `${currentSupplier.name}${currentSupplier.phone ? ` (${currentSupplier.phone})` : ''}`.toLowerCase() : '';

  const isMatchingSelection = currentDisplay && q === currentDisplay;
  const filtered = (!q || isMatchingSelection)
    ? suppliers
    : suppliers.filter(s => (s.name || '').toLowerCase().includes(q) || (s.phone || '').toLowerCase().includes(q));

  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="p-3 text-center text-xs text-slate-500">Nenhum fornecedor encontrado.</div>`;
  } else {
    const displayList = filtered.slice(0, 50);
    const itemsHtml = displayList.map(s => {
      const isSelected = currentId && Number(currentId) === Number(s.id);
      return `
        <div onclick="selectLinkSupplier(${s.id})" class="px-3.5 py-2.5 hover:bg-slate-100 cursor-pointer flex items-center justify-between ${isSelected ? 'bg-slate-100 font-semibold' : ''}">
          <div class="min-w-0 pr-2">
            <span class="block text-xs font-semibold text-slate-900 truncate">${escapeHtml(s.name)}</span>
            ${s.phone ? `<span class="block text-[11px] text-slate-500 truncate mt-0.5">${escapeHtml(s.phone)}</span>` : ''}
          </div>
          ${isSelected ? `<svg class="w-4 h-4 text-slate-900 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>` : ''}
        </div>
      `;
    }).join('');

    const moreHtml = filtered.length > 50
      ? `<div class="p-2 text-center text-[11px] text-slate-400 bg-slate-50 font-medium">Mostrando 50 de ${filtered.length} fornecedores · Digite para refinar</div>`
      : '';

    listEl.innerHTML = itemsHtml + moreHtml;
  }
  listEl.classList.remove('hidden');
}

function selectLinkSupplier(id) {
  const suppliers = (state.contacts || []).filter(c => c.type === 'fornecedor');
  const found = suppliers.find(s => Number(s.id) === Number(id));
  const hiddenInput = document.getElementById('linkSupplierSelect');
  const searchInput = document.getElementById('linkSupplierSearchInput');
  const clearBtn = document.getElementById('linkSupplierClearBtn');

  if (found) {
    if (hiddenInput) hiddenInput.value = found.id;
    if (searchInput) searchInput.value = `${found.name}${found.phone ? ` (${found.phone})` : ''}`;
    if (clearBtn) clearBtn.classList.remove('hidden');
  }
  closeLinkSupplierDropdown();
}

function clearLinkSupplierSelection() {
  const hiddenInput = document.getElementById('linkSupplierSelect');
  const searchInput = document.getElementById('linkSupplierSearchInput');
  const clearBtn = document.getElementById('linkSupplierClearBtn');

  if (hiddenInput) hiddenInput.value = '';
  if (searchInput) {
    searchInput.value = '';
    searchInput.focus();
  }
  if (clearBtn) clearBtn.classList.add('hidden');
  openLinkSupplierDropdown();
}

function filterLinkSupplierSelect(query = '') {
  populateLinkSupplier();
}

function addOrderItemRow(modelId = '', modelName = '', color = '', cut = 'baixa', qty = 1, cost = '', price = '', pairsPerGrade = 12, gradeNotes = '') {
  const container = document.getElementById('orderItemsTableContainer');
  const rowId = 'item_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6);

  let selectedModelObj = null;
  if (modelId) {
    selectedModelObj = state.models.find(x => Number(x.id) === Number(modelId));
  }

  if (selectedModelObj) {
    let effectiveCost = selectedModelObj.last_purchase_price || 0;
    if (color && selectedModelObj.photos) {
      const matched = selectedModelObj.photos.find(p => (p.color || '').trim().toLowerCase() === color.trim().toLowerCase());
      if (matched && matched.cost_price && Number(matched.cost_price) > 0) {
        effectiveCost = Number(matched.cost_price);
      }
    }
    if ((cost === '' || cost === null) && effectiveCost > 0) {
      cost = effectiveCost;
    }
    if ((price === '' || price === null) && cost !== '' && Number(cost) > 0) {
      price = (Number(cost) + 4).toFixed(2);
    }
    if (selectedModelObj.pairs_per_grade) {
      if (!pairsPerGrade || pairsPerGrade === 12) pairsPerGrade = selectedModelObj.pairs_per_grade;
    }
    if (selectedModelObj.is_special_grade) {
      if (!cut || cut === 'baixa') cut = 'especial';
      if (!gradeNotes && selectedModelObj.special_grade_notes) gradeNotes = selectedModelObj.special_grade_notes;
    }
  }
  if (cost === null || cost === undefined) cost = '';
  if (price === null || price === undefined) price = '';
  if (!pairsPerGrade || pairsPerGrade <= 0) pairsPerGrade = 12;

  const isCustom = !modelId && modelName && modelName !== 'Sem Modelo';
  const resolvedModelName = selectedModelObj ? selectedModelObj.name : (modelName || '');
  const searchDisplayVal = isCustom ? '+ Outro modelo' : (selectedModelObj ? selectedModelObj.name : '');
  const hiddenModelVal = isCustom ? 'custom' : (modelId ? String(modelId) : '');
  const hasSelection = Boolean(hiddenModelVal);

  const row = document.createElement('div');
  row.className = 'order-item-row grid grid-cols-1 md:grid-cols-[2.1fr_1.6fr_1.8fr_0.8fr_1fr_1.2fr_1.2fr_32px] gap-2 items-start p-2.5 rounded-lg bg-slate-50 border border-slate-200';
  row.id = rowId;

  const hasColorSelection = Boolean(color && String(color).trim());

  row.innerHTML = `
    <div class="item-model-combobox relative">
      <label class="md:hidden block text-[10px] font-semibold uppercase text-slate-500 mb-1">Modelo</label>
      <div class="relative">
        <svg class="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2 pointer-events-none" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
        <input type="text"
          class="item-model-search w-full pl-8 pr-6 py-1.5 rounded-md border border-slate-300 bg-white text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-900"
          placeholder="Buscar modelo ou marca..."
          value="${escapeHtml(searchDisplayVal)}"
          autocomplete="off"
          onfocus="openOrderItemModelDropdown('${rowId}')"
          oninput="onOrderItemModelSearchInput('${rowId}', this.value)"
          onkeydown="onOrderItemModelKeyDown(event, '${rowId}')">
        <button type="button"
          class="item-model-clear ${hasSelection ? '' : 'hidden'} absolute right-1.5 top-1.5 text-slate-400 hover:text-slate-700 transition"
          onclick="clearOrderItemModel('${rowId}')"
          data-tooltip="Limpar modelo" aria-label="Limpar modelo">
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>
      <input type="hidden" class="item-model-select" value="${escapeHtml(hiddenModelVal)}" data-name="${escapeHtml(resolvedModelName)}">
      <input type="text" class="item-model-custom w-full px-2.5 py-1.5 rounded-md border border-slate-300 text-xs mt-1.5 ${isCustom ? '' : 'hidden'}" placeholder="Nome do modelo" value="${escapeHtml(modelName)}">
    </div>
    <div class="item-color-combobox relative">
      <label class="md:hidden block text-[10px] font-semibold uppercase text-slate-500 mb-1">Cor</label>
      <div class="relative">
        <svg class="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2 pointer-events-none" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
        <input type="text"
          class="item-color w-full pl-8 pr-6 py-1.5 rounded-md border border-slate-300 bg-white text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-900"
          placeholder="Buscar ou digitar cor..."
          value="${escapeHtml(color)}"
          autocomplete="off"
          onfocus="openOrderItemColorDropdown('${rowId}')"
          oninput="onOrderItemColorSearchInput('${rowId}', this)"
          onkeydown="onOrderItemColorKeyDown(event, '${rowId}')"
          required>
        <button type="button"
          class="item-color-clear ${hasColorSelection ? '' : 'hidden'} absolute right-1.5 top-1.5 text-slate-400 hover:text-slate-700 transition"
          onclick="clearOrderItemColor('${rowId}')"
          data-tooltip="Limpar cor" aria-label="Limpar cor">
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>
    </div>
    <div>
      <label class="md:hidden block text-[10px] font-semibold uppercase text-slate-500 mb-1">Grade</label>
      <select class="item-cut w-full px-2 py-1.5 rounded-md border border-slate-300 bg-white text-xs text-slate-900 focus:outline-none focus:border-slate-900" onchange="onOrderItemCutChange('${rowId}', this)">
        <option value="baixa" ${cut === 'baixa' ? 'selected' : ''}>Baixa (34-39)</option>
        <option value="alta" ${cut === 'alta' ? 'selected' : ''}>Alta (38-43)</option>
        <option value="especial" ${cut === 'especial' ? 'selected' : ''}>Especial (Anotação)</option>
      </select>
      <input type="text" class="item-grade-notes w-full px-2 py-1 rounded-md border border-slate-300 text-[11px] text-slate-700 mt-1 ${cut === 'especial' ? '' : 'hidden'}" placeholder="Anotação da grade" value="${escapeHtml(gradeNotes)}" oninput="recalcOrderTotals()">
    </div>
    <div>
      <label class="md:hidden block text-[10px] font-semibold uppercase text-slate-500 mb-1">Qtd (cx)</label>
      <input type="number" min="1" class="item-qty w-full px-2 py-1.5 rounded-md border border-slate-300 text-xs text-slate-900 tabular-nums focus:outline-none focus:border-slate-900" value="${qty}" oninput="recalcOrderTotals()" required>
    </div>
    <div>
      <label class="md:hidden block text-[10px] font-semibold uppercase text-slate-500 mb-1">Pares</label>
      <div class="flex items-center gap-1">
        <input type="number" min="1" max="100" class="item-pairs-per-grade w-12 px-1.5 py-1.5 rounded-md border border-slate-300 bg-white text-xs text-slate-900 tabular-nums focus:outline-none focus:border-slate-900" value="${pairsPerGrade}" oninput="recalcOrderTotals()" data-tooltip="Pares por caixa (padrão 12)">
        <span class="item-pairs-display text-[11px] font-semibold text-slate-600 whitespace-nowrap">(${qty * pairsPerGrade} p)</span>
      </div>
    </div>
    <div>
      <label class="md:hidden block text-[10px] font-semibold uppercase text-slate-500 mb-1">Custo/Par (R$)</label>
      <input type="number" step="0.01" class="item-cost w-full px-2.5 py-1.5 rounded-md border border-slate-300 text-xs text-slate-900 tabular-nums focus:outline-none focus:border-slate-900" placeholder="Custo R$" value="${cost}" oninput="onOrderItemCostInput('${rowId}', this)" required>
    </div>
    <div>
      <label class="md:hidden block text-[10px] font-semibold uppercase text-slate-500 mb-1">Venda/Par (R$)</label>
      <input type="number" step="0.01" class="item-price w-full px-2.5 py-1.5 rounded-md border border-slate-300 text-xs text-slate-900 tabular-nums focus:outline-none focus:border-slate-900" placeholder="Venda R$" value="${price}" oninput="recalcOrderTotals()" required>
    </div>
    <div class="flex items-center justify-between md:justify-end gap-1 pt-1.5 md:pt-0">
      <span class="item-row-profit md:hidden text-xs font-semibold text-emerald-600 tabular-nums">R$ 0,00</span>
      <button type="button" onclick="document.getElementById('${rowId}').remove(); recalcOrderTotals();" class="p-1.5 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition" data-tooltip="Remover item" aria-label="Remover item">
        ${ICONS.x}
      </button>
    </div>
  `;

  container.appendChild(row);
  recalcOrderTotals();
}

function onOrderItemColorChange(rowId, colorInput) {
  const row = document.getElementById(rowId);
  if (!row) return;
  const selModel = row.querySelector('.item-model-select');
  const costInput = row.querySelector('.item-cost');
  const priceInput = row.querySelector('.item-price');
  if (!selModel || !selModel.value || selModel.value === 'custom') return;

  const model = state.models.find(m => Number(m.id) === Number(selModel.value));
  if (!model) return;

  const colorVal = colorInput.value.trim().toLowerCase();
  const matched = (model.photos || []).find(p => (p.color || '').trim().toLowerCase() === colorVal);

  let effectiveCost = model.last_purchase_price || 0;
  if (matched && matched.cost_price && Number(matched.cost_price) > 0) {
    effectiveCost = Number(matched.cost_price);
  }

  if (effectiveCost > 0) {
    costInput.value = effectiveCost;
    priceInput.value = (effectiveCost + 4).toFixed(2);
    recalcOrderTotals();
  }
}

function onOrderItemCostInput(rowId, costInput) {
  const row = document.getElementById(rowId);
  if (!row) return;
  const priceInput = row.querySelector('.item-price');
  const costVal = parseFloat(costInput.value);
  if (!isNaN(costVal) && costVal > 0 && priceInput) {
    priceInput.value = (costVal + 4).toFixed(2);
  }
  recalcOrderTotals();
}

function onOrderItemCutChange(rowId, selectEl) {
  const row = document.getElementById(rowId);
  if (!row) return;
  const notesInput = row.querySelector('.item-grade-notes');
  if (notesInput) {
    if (selectEl.value === 'especial') {
      notesInput.classList.remove('hidden');
      notesInput.focus();
    } else {
      notesInput.classList.add('hidden');
    }
  }
  recalcOrderTotals();
}

function normalizeSearchText(str) {
  return String(str || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

function positionFloatingDropdown(rowId, dropdownId, inputSelector, minWidthPx = 280) {
  const row = document.getElementById(rowId);
  const listEl = document.getElementById(dropdownId);
  if (!row || !listEl || listEl.classList.contains('hidden')) return;

  const input = row.querySelector(inputSelector);
  if (!input) return;
  const rect = input.getBoundingClientRect();
  const minWidth = Math.max(rect.width, minWidthPx);
  const maxLeft = Math.max(8, window.innerWidth - minWidth - 12);
  listEl.style.left = `${Math.min(rect.left, maxLeft)}px`;
  listEl.style.width = `${minWidth}px`;

  const spaceBelow = window.innerHeight - rect.bottom - 12;
  if (spaceBelow < 180 && rect.top > 220) {
    listEl.style.top = 'auto';
    listEl.style.bottom = `${window.innerHeight - rect.top + 4}px`;
  } else {
    listEl.style.bottom = 'auto';
    listEl.style.top = `${rect.bottom + 4}px`;
  }
}

function positionOrderItemModelDropdown(rowId) {
  positionFloatingDropdown(rowId, 'orderItemModelDropdownList', '.item-model-search', 280);
}

function openOrderItemModelDropdown(rowId) {
  closeOrderItemColorDropdown();
  state.activeModelDropdownRowId = rowId;
  const row = document.getElementById(rowId);
  const searchInput = row ? row.querySelector('.item-model-search') : null;
  const hiddenInput = row ? row.querySelector('.item-model-select') : null;
  const currentId = hiddenInput ? hiddenInput.value : '';
  const query = searchInput ? searchInput.value : '';

  // When focusing an already-selected model, show the full list initially so the user can easily switch
  let effectiveQuery = query;
  if (currentId && currentId !== 'custom') {
    const curModel = (state.models || []).find(m => Number(m.id) === Number(currentId));
    if (curModel && normalizeSearchText(query) === normalizeSearchText(curModel.name)) {
      effectiveQuery = '';
    }
  } else if (currentId === 'custom' && query === '+ Outro modelo') {
    effectiveQuery = '';
  }

  filterOrderItemModelDropdown(rowId, effectiveQuery);
}

function closeOrderItemModelDropdown() {
  state.activeModelDropdownRowId = null;
  const listEl = document.getElementById('orderItemModelDropdownList');
  if (listEl) listEl.classList.add('hidden');
}

function onOrderItemModelSearchInput(rowId, query) {
  state.activeModelDropdownRowId = rowId;
  const row = document.getElementById(rowId);
  if (row) {
    const clearBtn = row.querySelector('.item-model-clear');
    const hiddenInput = row.querySelector('.item-model-select');
    if (clearBtn) {
      clearBtn.classList.toggle('hidden', !query.trim() && !(hiddenInput && hiddenInput.value));
    }
    if (!query.trim() && hiddenInput) {
      hiddenInput.value = '';
      hiddenInput.dataset.name = '';
    }
  }
  filterOrderItemModelDropdown(rowId, query);
}

function onOrderItemModelKeyDown(e, rowId) {
  if (e.key === 'Escape') {
    closeOrderItemModelDropdown();
    return;
  }
  if (e.key === 'Enter') {
    const listEl = document.getElementById('orderItemModelDropdownList');
    if (listEl && !listEl.classList.contains('hidden')) {
      e.preventDefault();
      const firstOption = listEl.querySelector('[data-model-option]');
      if (firstOption) firstOption.click();
    }
  }
}

function filterOrderItemModelDropdown(rowId, query = '') {
  const listEl = document.getElementById('orderItemModelDropdownList');
  const row = document.getElementById(rowId);
  if (!listEl || !row) return;

  const hiddenInput = row.querySelector('.item-model-select');
  const currentId = hiddenInput ? hiddenInput.value : '';
  const allModels = state.models || [];
  const q = normalizeSearchText(query);

  const filtered = !q
    ? allModels
    : allModels.filter(m => {
        const catMeta = MODEL_CATEGORIES[m.category || ''];
        const catText = catMeta ? catMeta.label : '';
        return normalizeSearchText(m.name).includes(q) ||
          normalizeSearchText(m.brand).includes(q) ||
          normalizeSearchText(catText).includes(q);
      });

  const displayList = filtered.slice(0, 50);
  let html = '';

  if (displayList.length === 0) {
    html += `<div class="p-3 text-center text-xs text-slate-500">Nenhum modelo encontrado para "${escapeHtml(query)}".</div>`;
  } else {
    html += displayList.map(m => {
      const isSelected = currentId && currentId !== 'custom' && Number(currentId) === Number(m.id);
      const primaryPhoto = (m.photos && (m.photos.find(p => p.is_primary === 1) || m.photos[0])) || null;
      const thumbUrl = primaryPhoto ? primaryPhoto.url : '/assets/sneaker-default.svg';
      const gradeBadge = m.is_special_grade ? `Esp. ${m.pairs_per_grade || 12}p` : `${m.pairs_per_grade || 12}p`;
      const catMeta = MODEL_CATEGORIES[m.category || ''];
      const catSuffix = catMeta ? ` · ${catMeta.label}` : '';

      return `
        <div data-model-option="1" onclick="selectOrderItemModel('${rowId}', ${m.id})"
          class="px-3 py-2 hover:bg-slate-100 cursor-pointer flex items-center justify-between gap-2 ${isSelected ? 'bg-slate-100 font-semibold' : ''}">
          <div class="flex items-center gap-2.5 min-w-0">
            <img src="${escapeHtml(thumbUrl)}" alt="" class="w-8 h-8 rounded object-cover border border-slate-200 bg-slate-50 shrink-0">
            <div class="min-w-0">
              <span class="block text-xs font-semibold text-slate-900 truncate">${escapeHtml(m.name)}</span>
              <span class="block text-[11px] text-slate-500 truncate">${escapeHtml(m.brand || 'Sem marca')}${catSuffix} · ${formatCurrency(m.last_purchase_price || 0)}/par · ${gradeBadge}</span>
            </div>
          </div>
          ${isSelected ? `<svg class="w-4 h-4 text-slate-900 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>` : ''}
        </div>
      `;
    }).join('');

    if (filtered.length > 50) {
      html += `<div class="p-2 text-center text-[11px] text-slate-400 bg-slate-50 font-medium">Mostrando 50 de ${filtered.length} modelos · Digite para refinar</div>`;
    }
  }

  const rawSearchText = (row.querySelector('.item-model-search')?.value || '').trim();
  const safeCustomSeed = rawSearchText === '+ Outro modelo' ? '' : rawSearchText;
  html += `
    <div onclick="selectOrderItemCustomModel('${rowId}', decodeURIComponent('${encodeURIComponent(safeCustomSeed)}'))"
      class="px-3 py-2 bg-slate-50 hover:bg-slate-100 cursor-pointer text-xs font-semibold text-slate-700 flex items-center gap-1.5 border-t border-slate-200">
      <span>+ Outro modelo${safeCustomSeed ? `: "${escapeHtml(safeCustomSeed)}"` : ' (personalizado)'}</span>
    </div>
  `;

  listEl.innerHTML = html;
  listEl.classList.remove('hidden');
  positionOrderItemModelDropdown(rowId);
}

function selectOrderItemModel(rowId, modelId) {
  const row = document.getElementById(rowId);
  if (!row) return;
  const mod = (state.models || []).find(m => Number(m.id) === Number(modelId));
  if (!mod) return;

  const hiddenInput = row.querySelector('.item-model-select');
  const searchInput = row.querySelector('.item-model-search');
  const clearBtn = row.querySelector('.item-model-clear');
  const customInput = row.querySelector('.item-model-custom');

  if (hiddenInput) {
    hiddenInput.value = String(mod.id);
    hiddenInput.dataset.name = mod.name;
  }
  if (searchInput) searchInput.value = mod.name;
  if (clearBtn) clearBtn.classList.remove('hidden');
  if (customInput) customInput.classList.add('hidden');

  closeOrderItemModelDropdown();
  applyOrderItemModelSelection(rowId, mod);
}

function selectOrderItemCustomModel(rowId, seedName = '') {
  const row = document.getElementById(rowId);
  if (!row) return;
  const hiddenInput = row.querySelector('.item-model-select');
  const searchInput = row.querySelector('.item-model-search');
  const clearBtn = row.querySelector('.item-model-clear');
  const customInput = row.querySelector('.item-model-custom');

  if (hiddenInput) {
    hiddenInput.value = 'custom';
    hiddenInput.dataset.name = '';
  }
  if (searchInput) searchInput.value = '+ Outro modelo';
  if (clearBtn) clearBtn.classList.remove('hidden');
  if (customInput) {
    customInput.classList.remove('hidden');
    if (seedName) customInput.value = seedName;
    customInput.focus();
  }
  closeOrderItemModelDropdown();
  if (state.activeColorDropdownRowId === rowId) openOrderItemColorDropdown(rowId);
  recalcOrderTotals();
}

function clearOrderItemModel(rowId) {
  const row = document.getElementById(rowId);
  if (!row) return;
  const hiddenInput = row.querySelector('.item-model-select');
  const searchInput = row.querySelector('.item-model-search');
  const clearBtn = row.querySelector('.item-model-clear');
  const customInput = row.querySelector('.item-model-custom');

  if (hiddenInput) {
    hiddenInput.value = '';
    hiddenInput.dataset.name = '';
  }
  if (customInput) {
    customInput.value = '';
    customInput.classList.add('hidden');
  }
  if (clearBtn) clearBtn.classList.add('hidden');
  if (searchInput) {
    searchInput.value = '';
    searchInput.focus();
  }
  openOrderItemModelDropdown(rowId);
  recalcOrderTotals();
}

function applyOrderItemModelSelection(rowId, mod) {
  const row = document.getElementById(rowId);
  if (!row || !mod) return;
  const costInput = row.querySelector('.item-cost');
  const priceInput = row.querySelector('.item-price');
  const colorInput = row.querySelector('.item-color');
  const cutSelect = row.querySelector('.item-cut');
  const notesInput = row.querySelector('.item-grade-notes');
  const pairsInput = row.querySelector('.item-pairs-per-grade');

  const modelCost = Number(mod.last_purchase_price) || 0;
  const isSpecial = Number(mod.is_special_grade) === 1;
  const modPairs = Number(mod.pairs_per_grade) || 12;
  const modNotes = mod.special_grade_notes || '';
  const photos = mod.photos || [];

  let effectiveCost = modelCost;
  const currentColor = colorInput?.value.trim().toLowerCase();
  const matched = photos.find(p => (p.color || '').trim().toLowerCase() === currentColor);
  if (matched && matched.cost_price && Number(matched.cost_price) > 0) {
    effectiveCost = Number(matched.cost_price);
  }

  if (effectiveCost > 0) {
    costInput.value = effectiveCost;
    if (priceInput) priceInput.value = (effectiveCost + 4).toFixed(2);
  }

  if (isSpecial) {
    if (cutSelect) cutSelect.value = 'especial';
    if (notesInput) {
      notesInput.classList.remove('hidden');
      notesInput.value = modNotes;
    }
    if (pairsInput) pairsInput.value = modPairs || 12;
  } else {
    if (cutSelect && cutSelect.value === 'especial') cutSelect.value = 'baixa';
    if (notesInput) notesInput.classList.add('hidden');
    if (pairsInput) pairsInput.value = modPairs || 12;
  }

  recalcOrderTotals();
  if (state.activeColorDropdownRowId === rowId) {
    openOrderItemColorDropdown(rowId);
  }
}

// --- COMBOBOX DE COR COM FOTOS NOS ITENS DO PEDIDO ---
function getOrderItemSelectedModel(row) {
  if (!row) return null;
  const selModel = row.querySelector('.item-model-select');
  if (!selModel || !selModel.value || selModel.value === 'custom') return null;
  return (state.models || []).find(m => Number(m.id) === Number(selModel.value)) || null;
}

function positionOrderItemColorDropdown(rowId) {
  positionFloatingDropdown(rowId, 'orderItemColorDropdownList', '.item-color', 260);
}

function openOrderItemColorDropdown(rowId) {
  closeOrderItemModelDropdown();
  state.activeColorDropdownRowId = rowId;
  const row = document.getElementById(rowId);
  const colorInput = row ? row.querySelector('.item-color') : null;
  const query = colorInput ? colorInput.value : '';
  const mod = getOrderItemSelectedModel(row);
  const photos = mod && Array.isArray(mod.photos) ? mod.photos : [];

  // When focusing an already-selected variation color, show all variations first so switching is easy
  let effectiveQuery = query;
  if (query && photos.some(p => normalizeSearchText(p.color) === normalizeSearchText(query))) {
    effectiveQuery = '';
  }

  filterOrderItemColorDropdown(rowId, effectiveQuery);
}

function closeOrderItemColorDropdown() {
  state.activeColorDropdownRowId = null;
  const listEl = document.getElementById('orderItemColorDropdownList');
  if (listEl) listEl.classList.add('hidden');
}

function onOrderItemColorSearchInput(rowId, inputEl) {
  state.activeColorDropdownRowId = rowId;
  const row = document.getElementById(rowId);
  if (row) {
    const clearBtn = row.querySelector('.item-color-clear');
    if (clearBtn) clearBtn.classList.toggle('hidden', !inputEl.value.trim());
  }
  onOrderItemColorChange(rowId, inputEl);
  filterOrderItemColorDropdown(rowId, inputEl.value);
}

function onOrderItemColorKeyDown(e, rowId) {
  if (e.key === 'Escape') {
    closeOrderItemColorDropdown();
    return;
  }
  if (e.key === 'Enter') {
    const listEl = document.getElementById('orderItemColorDropdownList');
    if (listEl && !listEl.classList.contains('hidden')) {
      e.preventDefault();
      const firstOption = listEl.querySelector('[data-color-option]');
      if (firstOption) {
        firstOption.click();
      } else {
        closeOrderItemColorDropdown();
      }
    }
  }
}

function filterOrderItemColorDropdown(rowId, query = '') {
  const listEl = document.getElementById('orderItemColorDropdownList');
  const row = document.getElementById(rowId);
  if (!listEl || !row) return;

  const mod = getOrderItemSelectedModel(row);
  const photos = mod && Array.isArray(mod.photos) ? mod.photos : [];
  const colorInput = row.querySelector('.item-color');
  const rawTyped = (colorInput?.value || '').trim();
  const currentNorm = normalizeSearchText(rawTyped);
  const q = normalizeSearchText(query);

  const filtered = !q
    ? photos
    : photos.filter(p => normalizeSearchText(p.color || 'Padrão').includes(q));

  const displayList = filtered.slice(0, 50);
  let html = '';

  if (!mod) {
    html += `<div class="p-3 text-center text-xs text-slate-500">Selecione um modelo cadastrado para ver fotos ou digite a cor livremente.</div>`;
  } else if (photos.length === 0) {
    html += `<div class="p-3 text-center text-xs text-slate-500">Este modelo não possui variações de cor cadastradas.</div>`;
  } else if (displayList.length === 0) {
    html += `<div class="p-3 text-center text-xs text-slate-500">Nenhuma cor encontrada para "${escapeHtml(query)}".</div>`;
  } else {
    const baseCost = Number(mod.last_purchase_price) || 0;
    html += displayList.map(p => {
      const colorName = p.color || 'Padrão';
      const isSelected = Boolean(currentNorm) && normalizeSearchText(colorName) === currentNorm;
      const thumbUrl = p.url || '/assets/sneaker-default.svg';
      const hasCustomCost = p.cost_price && Number(p.cost_price) > 0;
      const effCost = hasCustomCost ? Number(p.cost_price) : baseCost;
      const customCostLabel = (hasCustomCost && effCost !== baseCost) ? ' · Custo específico' : '';
      const coverBadge = Number(p.is_primary) === 1
        ? `<span class="px-1.5 py-0.5 rounded bg-slate-900 text-white text-[9px] font-bold uppercase tracking-wide shrink-0">Capa</span>`
        : '';

      return `
        <div data-color-option="1" onclick="selectOrderItemColor('${rowId}', decodeURIComponent('${encodeURIComponent(colorName)}'))"
          class="px-3 py-2 hover:bg-slate-100 cursor-pointer flex items-center justify-between gap-2 ${isSelected ? 'bg-slate-100 font-semibold' : ''}">
          <div class="flex items-center gap-2.5 min-w-0">
            <img src="${escapeHtml(thumbUrl)}" alt="" class="w-8 h-8 rounded object-cover border border-slate-200 bg-slate-50 shrink-0">
            <div class="min-w-0">
              <div class="flex items-center gap-1.5 min-w-0">
                <span class="block text-xs font-semibold text-slate-900 truncate">${escapeHtml(colorName)}</span>
                ${coverBadge}
              </div>
              <span class="block text-[11px] text-slate-500 truncate">${formatCurrency(effCost)}/par${customCostLabel}</span>
            </div>
          </div>
          ${isSelected ? `<svg class="w-4 h-4 text-slate-900 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>` : ''}
        </div>
      `;
    }).join('');

    if (filtered.length > 50) {
      html += `<div class="p-2 text-center text-[11px] text-slate-400 bg-slate-50 font-medium">Mostrando 50 de ${filtered.length} cores · Digite para refinar</div>`;
    }
  }

  const matchesExactPhoto = currentNorm && photos.some(p => normalizeSearchText(p.color || 'Padrão') === currentNorm);
  if (rawTyped && !matchesExactPhoto) {
    html += `
      <div data-color-option="1" onclick="selectOrderItemColor('${rowId}', decodeURIComponent('${encodeURIComponent(rawTyped)}'))"
        class="px-3 py-2 bg-slate-50 hover:bg-slate-100 cursor-pointer text-xs font-semibold text-slate-700 flex items-center gap-1.5 border-t border-slate-200">
        <span>+ Usar cor: "${escapeHtml(rawTyped)}"</span>
      </div>
    `;
  }

  listEl.innerHTML = html;
  listEl.classList.remove('hidden');
  positionOrderItemColorDropdown(rowId);
}

function selectOrderItemColor(rowId, colorName) {
  const row = document.getElementById(rowId);
  if (!row) return;
  const colorInput = row.querySelector('.item-color');
  const clearBtn = row.querySelector('.item-color-clear');
  if (colorInput) {
    colorInput.value = colorName;
  }
  if (clearBtn) {
    clearBtn.classList.toggle('hidden', !String(colorName || '').trim());
  }
  closeOrderItemColorDropdown();
  if (colorInput) onOrderItemColorChange(rowId, colorInput);
}

function clearOrderItemColor(rowId) {
  const row = document.getElementById(rowId);
  if (!row) return;
  const colorInput = row.querySelector('.item-color');
  const clearBtn = row.querySelector('.item-color-clear');
  if (clearBtn) clearBtn.classList.add('hidden');
  if (colorInput) {
    colorInput.value = '';
    colorInput.focus();
    onOrderItemColorChange(rowId, colorInput);
  }
  openOrderItemColorDropdown(rowId);
}

function onOrderItemModelChange(rowId, selectEl) {
  if (!selectEl) return;
  if (selectEl.value === 'custom') {
    selectOrderItemCustomModel(rowId);
  } else if (selectEl.value) {
    const mod = (state.models || []).find(m => Number(m.id) === Number(selectEl.value));
    if (mod) applyOrderItemModelSelection(rowId, mod);
  }
}

function onOrderPaymentStatusChange() {
  const statusEl = document.getElementById('orderPaymentStatus');
  const container = document.getElementById('orderPaidAmountContainer');
  const paidInput = document.getElementById('orderPaidAmount');
  if (!statusEl || !container) return;

  if (statusEl.value === 'partial') {
    container.classList.remove('hidden');
    onOrderPaidAmountChange();
    if (paidInput && !paidInput.value) {
      paidInput.focus();
    }
  } else {
    container.classList.add('hidden');
    if (paidInput) paidInput.value = '';
  }
}

function onOrderPaidAmountChange() {
  const total = Number(state.currentModalOrderFinalVal) || 0;
  const paidInput = document.getElementById('orderPaidAmount');
  const remainingEl = document.getElementById('orderRemainingVal');
  if (!remainingEl) return;

  const paid = Math.max(0, Number(paidInput?.value) || 0);
  const remaining = Math.max(0, total - paid);
  remainingEl.textContent = formatCurrency(remaining);
  if (paid >= total && total > 0) {
    remainingEl.className = 'text-emerald-600 font-bold tabular-nums';
  } else {
    remainingEl.className = 'text-rose-600 font-bold tabular-nums';
  }
}

function recalcOrderTotals() {
  const container = document.getElementById('orderItemsTableContainer');
  const rows = container.querySelectorAll('.order-item-row');
  let totalBoxes = 0;
  let totalPairs = 0;
  let totalVal = 0;
  let totalCost = 0;

  rows.forEach(r => {
    const qty = Math.max(1, Number(r.querySelector('.item-qty')?.value) || 1);
    const pairsPerGrade = Math.max(1, Number(r.querySelector('.item-pairs-per-grade')?.value) || 12);
    const itemPairs = qty * pairsPerGrade;
    const cost = Number(r.querySelector('.item-cost')?.value) || 0;
    const price = Number(r.querySelector('.item-price')?.value) || 0;

    const itemRevenue = itemPairs * price;
    const itemCost = itemPairs * cost;
    const itemProfit = itemRevenue - itemCost;

    const rowProfitEl = r.querySelector('.item-row-profit');
    if (rowProfitEl) {
      rowProfitEl.textContent = `Lucro: ${itemProfit >= 0 ? '+' : ''}${formatCurrency(itemProfit)}`;
      rowProfitEl.className = `item-row-profit md:hidden text-xs font-semibold tabular-nums ${itemProfit >= 0 ? 'text-emerald-600' : 'text-rose-600'}`;
    }

    const pairsDisplayEl = r.querySelector('.item-pairs-display');
    if (pairsDisplayEl) {
      pairsDisplayEl.textContent = `(${itemPairs} p)`;
      pairsDisplayEl.title = `${qty} cx x ${pairsPerGrade} pares = ${itemPairs} pares`;
    }

    totalBoxes += qty;
    totalPairs += itemPairs;
    totalVal += itemRevenue;
    totalCost += itemCost;
  });

  const discountInput = document.getElementById('orderDiscount');
  const discount = Math.max(0, Number(discountInput?.value) || 0);
  const finalVal = Math.max(0, totalVal - discount);
  const totalProfit = finalVal - totalCost;

  state.currentModalOrderFinalVal = finalVal;
  if (document.getElementById('orderPaymentStatus')?.value === 'partial') {
    onOrderPaidAmountChange();
  }

  document.getElementById('modalOrderTotalBoxes').textContent = `${totalBoxes} cx (${totalPairs} pares)`;
  document.getElementById('modalOrderTotalValue').textContent = formatCurrency(finalVal);
  document.getElementById('modalOrderTotalCost').textContent = formatCurrency(totalCost);

  const discountBadge = document.getElementById('modalOrderDiscountBadge');
  if (discountBadge) {
    if (discount > 0) {
      discountBadge.textContent = `Subtotal ${formatCurrency(totalVal)} | - ${formatCurrency(discount)}`;
      discountBadge.classList.remove('hidden');
    } else {
      discountBadge.classList.add('hidden');
    }
  }

  const profitEl = document.getElementById('modalOrderTotalProfit');
  profitEl.textContent = `${totalProfit >= 0 ? '+' : ''}${formatCurrency(totalProfit)}`;
  profitEl.className = `text-base font-bold tabular-nums ${totalProfit >= 0 ? 'text-emerald-600' : 'text-rose-600'}`;
}

async function editOrder(orderId) {
  try {
    const res = await fetch(`/api/orders/${orderId}`);
    if (!res.ok) {
      showToast('Não foi possível carregar o pedido.', 'error');
      return;
    }
    const order = await res.json();

    document.getElementById('orderEditId').value = order.id;
    document.getElementById('modalNewOrderTitle').textContent = `Editar Pedido #${order.id} — ${order.customer_name}`;
    document.getElementById('btnSubmitOrder').textContent = 'Salvar Alterações';

    populateClientSelect(order.customer_id);
    document.getElementById('orderDispatchFriday').value = order.dispatch_friday || '';
    document.getElementById('orderDate').value = order.order_date || '';
    document.getElementById('orderDispatchStatus').value = order.is_dispatched ? '1' : '0';

    const payStatus = order.payment_status || (order.is_paid ? '1' : '0');
    const isPartial = payStatus === 'partial' || (!order.is_paid && Number(order.paid_amount) > 0);
    const payStatusSelect = document.getElementById('orderPaymentStatus');
    const paidInput = document.getElementById('orderPaidAmount');
    const paidContainer = document.getElementById('orderPaidAmountContainer');

    if (isPartial) {
      if (payStatusSelect) payStatusSelect.value = 'partial';
      if (paidInput) paidInput.value = (Number(order.paid_amount) || 0).toFixed(2);
      if (paidContainer) paidContainer.classList.remove('hidden');
    } else if (order.is_paid === 1 || payStatus === 'paid') {
      if (payStatusSelect) payStatusSelect.value = '1';
      if (paidInput) paidInput.value = '';
      if (paidContainer) paidContainer.classList.add('hidden');
    } else {
      if (payStatusSelect) payStatusSelect.value = '0';
      if (paidInput) paidInput.value = '';
      if (paidContainer) paidContainer.classList.add('hidden');
    }

    document.getElementById('orderNotes').value = order.notes || '';
    const editDiscountEl = document.getElementById('orderDiscount');
    if (editDiscountEl) {
      editDiscountEl.value = (order.discount !== undefined && order.discount !== null) ? Number(order.discount).toFixed(2) : '0.00';
    }

    const container = document.getElementById('orderItemsTableContainer');
    container.innerHTML = '';

    if (order.items && order.items.length > 0) {
      order.items.forEach(it => {
        addOrderItemRow(
          it.model_id,
          it.model_name,
          it.color,
          it.cut_type,
          it.quantity,
          it.cost_price,
          it.unit_price,
          it.pairs_per_grade || 12,
          it.grade_notes || ''
        );
      });
    } else {
      addOrderItemRow();
    }

    recalcOrderTotals();
    openModal('modalNewOrder');
  } catch (err) {
    showToast('Erro ao abrir pedido para edição.', 'error');
  }
}

async function handleSaveOrder(e) {
  e.preventDefault();
  if (!validateFormFields(e.currentTarget || e.target)) {
    const custId = document.getElementById('orderCustomerSelect')?.value;
    if (!custId) openCustomerDropdown();
    return;
  }
  const editId = document.getElementById('orderEditId').value;
  const customerId = document.getElementById('orderCustomerSelect').value;
  const dispatchFriday = document.getElementById('orderDispatchFriday').value;
  const orderDate = document.getElementById('orderDate').value;
  const dispatchStatus = document.getElementById('orderDispatchStatus').value;
  const paymentStatus = document.getElementById('orderPaymentStatus').value; // '0', 'partial', or '1'
  let paidAmount = 0;
  if (paymentStatus === 'partial') {
    const paidInput = document.getElementById('orderPaidAmount');
    paidAmount = Math.max(0, Number(paidInput?.value) || 0);
    if (paidAmount <= 0) {
      showToast('Informe o valor já quitado / entrada para pagamento parcial.', 'error');
      paidInput?.focus();
      return;
    }
  }
  const notes = document.getElementById('orderNotes').value.trim();

  const container = document.getElementById('orderItemsTableContainer');
  const rows = container.querySelectorAll('.order-item-row');
  if (rows.length === 0) {
    showToast('Adicione pelo menos um item ao pedido.', 'error');
    return;
  }

  const items = [];
  rows.forEach(r => {
    const selModel = r.querySelector('.item-model-select');
    const customInput = r.querySelector('.item-model-custom');
    let modelName = '';
    let modelId = null;

    if (selModel && selModel.value === 'custom') {
      modelName = customInput ? (customInput.value.trim() || 'Sem Modelo') : 'Sem Modelo';
    } else if (selModel && selModel.value) {
      modelId = Number(selModel.value);
      const matchedModel = (state.models || []).find(m => Number(m.id) === modelId);
      modelName = selModel.dataset.name || (matchedModel ? matchedModel.name : '') || 'Sem Modelo';
    } else {
      const typedSearch = r.querySelector('.item-model-search')?.value.trim();
      modelName = typedSearch || 'Sem Modelo';
    }

    const color = r.querySelector('.item-color').value.trim() || 'Padrão';
    const cutType = r.querySelector('.item-cut').value;
    const gradeNotes = (r.querySelector('.item-grade-notes')?.value || '').trim();
    const qty = Math.max(1, Number(r.querySelector('.item-qty').value) || 1);
    const pairsPerGrade = Math.max(1, Number(r.querySelector('.item-pairs-per-grade')?.value) || 12);
    const totalPairs = qty * pairsPerGrade;
    const costPrice = Number(r.querySelector('.item-cost').value) || 0;
    const unitPrice = Number(r.querySelector('.item-price').value) || 0;

    items.push({
      model_id: modelId,
      model_name: modelName,
      color,
      cut_type: cutType,
      quantity: qty,
      pairs_per_grade: pairsPerGrade,
      total_pairs: totalPairs,
      grade_notes: gradeNotes,
      cost_price: costPrice,
      unit_price: unitPrice
    });
  });

  const discount = Math.max(0, Number(document.getElementById('orderDiscount')?.value) || 0);

  const payload = {
    customer_id: customerId,
    dispatch_friday: dispatchFriday,
    order_date: orderDate,
    is_dispatched: Number(dispatchStatus),
    is_paid: paymentStatus === '1' ? 1 : 0,
    payment_status: paymentStatus,
    paid_amount: paidAmount,
    notes,
    discount,
    items
  };

  await withFormSubmitLock(document.getElementById('formNewOrder'), async () => {
    try {
      const url = editId ? `/api/orders/${editId}` : '/api/orders';
      const method = editId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        showToast(editId ? 'Pedido atualizado com sucesso.' : 'Pedido salvo com sucesso.');
        closeModal('modalNewOrder');
        await loadOrders();
        await loadPendingListOrders();
        await loadDashboard();
        await loadFridaysInfo();
        await loadStock({ silent: true });
      } else {
        const err = await res.json();
        showToast(err.error || 'Erro ao salvar pedido.', 'error');
      }
    } catch (err) {
      showToast('Erro de conexão ao salvar pedido.', 'error');
    }
  });
}

async function handleClearSampleData() {
  const confirmed = await openConfirmModal({
    title: 'Remover dados de exemplo',
    message: 'Deseja remover os pedidos e contatos fictícios de exemplo?\n\nO banco ficará limpo para receber exclusivamente seus registros reais.',
    confirmText: 'Remover Exemplos',
    danger: true
  });
  if (!confirmed) return;

  try {
    const res = await fetch('/api/clear-sample-data', { method: 'POST' });
    if (res.ok) {
      const data = await res.json();
      showToast(data.message || 'Dados de exemplo removidos com sucesso.');
      closeModal('modalSettings');
      await loadContacts();
      await loadModels();
      await loadOrders();
      await loadPendingListOrders();
      await loadDashboard();
      await loadFridaysInfo();
    } else {
      showToast('Erro ao limpar dados de exemplo.', 'error');
    }
  } catch (err) {
    showToast('Erro de comunicação com o servidor.', 'error');
  }
}

async function copyOrderList(orderId) {
  try {
    const res = await fetch(`/api/orders/${orderId}/tree-list`);
    if (!res.ok) return;
    const data = await res.json();
    await navigator.clipboard.writeText(data.formattedText);
    await markOrderListGenerated(orderId, 1);
    showToast('Lista copiada e marcada como feita.');
  } catch (err) {
    showToast('Erro ao copiar lista.', 'error');
  }
}

async function sendOrderWhatsApp(orderId) {
  try {
    // Open WhatsApp synchronously when order is already in memory to preserve user click gesture on mobile/desktop
    const cached = state.orders.find(o => Number(o.id) === Number(orderId)) ||
      state.pendingListOrders.find(o => Number(o.id) === Number(orderId));

    if (cached && cached.items) {
      const formattedText = generateAsciiTreeClient(
        cached.items,
        state.settings.pix_key || '00000000000',
        state.settings.pix_name || 'SUA DISTRIBUIDORA LTDA',
        cached.customer_name || '',
        cached.discount || 0
      );
      openWhatsApp(cached.customer_phone || '', formattedText);
      await markOrderListGenerated(orderId, 1);
      showToast('WhatsApp aberto e lista marcada como feita.');
      return;
    }

    const res = await fetch(`/api/orders/${orderId}/tree-list`);
    if (!res.ok) return;
    const data = await res.json();
    openWhatsApp(data.customer?.phone || '', data.formattedText);
    await markOrderListGenerated(orderId, 1);
    showToast('WhatsApp aberto e lista marcada como feita.');
  } catch (err) {
    showToast('Erro ao abrir WhatsApp.', 'error');
  }
}

// ========================================================
// 3. SHOE MODELS & PHOTOS
// ========================================================
const MODEL_CATEGORIES = {
  chinelo: { label: 'Chinelo', badgeClass: 'bg-cyan-50 text-cyan-800 border-cyan-200' },
  infantil_bebe: { label: 'Infantil / Bebê', badgeClass: 'bg-amber-50 text-amber-800 border-amber-200' },
  adulto: { label: 'Adulto', badgeClass: 'bg-slate-100 text-slate-700 border-slate-200' }
};

async function loadModels() {
  try {
    const res = await fetch('/api/models');
    if (!res.ok) return;
    const models = await res.json();
    state.models = models;
    document.getElementById('countModels').textContent = models.length;

    updateModelCategoryCounts();
    filterModels();
    populateModelSelects(models);
  } catch (err) {
    console.error('Error loading models:', err);
  }
}

function updateModelCategoryCounts() {
  const group = document.getElementById('modelCategoryFilterGroup');
  if (!group) return;
  const models = state.models || [];
  const counts = {
    todos: models.length,
    chinelo: models.filter(m => m.category === 'chinelo').length,
    infantil_bebe: models.filter(m => m.category === 'infantil_bebe').length,
    adulto: models.filter(m => m.category === 'adulto').length
  };
  const baseLabels = {
    todos: 'Todos',
    chinelo: 'Chinelo',
    infantil_bebe: 'Infantil / Bebê',
    adulto: 'Adulto'
  };
  group.querySelectorAll('.filter-btn').forEach(btn => {
    const cat = btn.dataset.category;
    if (cat && baseLabels[cat]) {
      btn.textContent = `${baseLabels[cat]} (${counts[cat] || 0})`;
    }
  });
}

function populateModelSelects(models) {
  const uploadSel = document.getElementById('uploadModelSelect');
  if (uploadSel) {
    uploadSel.innerHTML = models.map(m => `<option value="${m.id}">${escapeHtml(m.name)} (${escapeHtml(m.brand || 'Sem marca')})</option>`).join('');
  }
}

function filterModelsByCategory(category) {
  state.modelCategoryFilter = category || 'todos';
  const group = document.getElementById('modelCategoryFilterGroup');
  if (group) {
    group.querySelectorAll('.filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.category === state.modelCategoryFilter);
    });
  }
  filterModels();
}

function filterModels() {
  const rawQuery = document.getElementById('modelSearchInput')?.value || '';
  const q = normalizeSearchText(rawQuery);
  const catFilter = state.modelCategoryFilter || 'todos';

  const filtered = (state.models || []).filter(m => {
    if (catFilter !== 'todos' && (m.category || '') !== catFilter) {
      return false;
    }
    if (!q) return true;
    const catMeta = MODEL_CATEGORIES[m.category || ''];
    const catLabel = catMeta ? catMeta.label : '';
    return normalizeSearchText(m.name).includes(q) ||
      normalizeSearchText(m.brand).includes(q) ||
      normalizeSearchText(m.description).includes(q) ||
      normalizeSearchText(catLabel).includes(q);
  });
  renderModels(filtered);
}

async function quickUpdateModelCategory(modelId, newCategory) {
  try {
    const res = await fetch(`/api/models/${modelId}/category`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ category: newCategory })
    });
    if (res.ok) {
      const target = (state.models || []).find(m => Number(m.id) === Number(modelId));
      if (target) target.category = newCategory;
      updateModelCategoryCounts();
      filterModels();
      const label = MODEL_CATEGORIES[newCategory]?.label || 'Sem categoria';
      showToast(`Categoria atualizada para ${label}.`);
    } else {
      showToast('Erro ao atualizar categoria.', 'error');
    }
  } catch (err) {
    showToast('Erro de conexão ao atualizar categoria.', 'error');
  }
}

// State for product registration & profile variations
let newModelVariations = [];
let activeProfileModelId = null;
let activeProfileVariationId = null;
let profileNewVarPhotoBase64 = null;
let profileNewVarPhotoName = '';

function renderModels(models) {
  const container = document.getElementById('modelsGridContainer');
  if (!models || models.length === 0) {
    const hasAnyModels = (state.models || []).length > 0;
    container.innerHTML = hasAnyModels
      ? `
      <div class="col-span-full bg-white rounded-xl border border-slate-200 p-12 text-center shadow-xs">
        <p class="text-sm text-slate-500 mb-4">Nenhum modelo encontrado para o filtro ou busca selecionada.</p>
        <button onclick="document.getElementById('modelSearchInput').value=''; filterModelsByCategory('todos');" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition">
          Limpar Filtros
        </button>
      </div>
    `
      : `
      <div class="col-span-full bg-white rounded-xl border border-slate-200 p-12 text-center shadow-xs">
        <p class="text-sm text-slate-500 mb-4">Nenhum modelo cadastrado.</p>
        <button onclick="openNewModelModal()" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 transition">
          Cadastrar Novo Modelo
        </button>
      </div>
    `;
    return;
  }

  container.innerHTML = models.map(m => {
    const photos = m.photos || [];
    const primaryPhoto = photos.find(p => p.is_primary === 1) || photos[0] || null;
    const coverUrl = primaryPhoto ? primaryPhoto.url : '/assets/sneaker-default.svg';
    const coverColor = primaryPhoto ? (primaryPhoto.color || 'Padrão') : 'Sem variação';

    const suppliersHtml = (m.suppliers && m.suppliers.length > 0) ? m.suppliers.map(s => {
      const waUrl = getWhatsAppUrl(s.supplier_phone);
      return `
        <div class="flex items-center justify-between gap-2 py-2 border-b border-slate-100 last:border-0">
          <div class="flex items-center gap-2 min-w-0">
            <img src="${escapeHtml(s.supplier_photo || '/assets/supplier1.svg')}" class="w-6 h-6 rounded-full object-cover border border-slate-200 shrink-0" alt="">
            <div class="min-w-0">
              <div class="text-xs font-semibold text-slate-800 truncate">${escapeHtml(s.supplier_name)}</div>
              ${s.notes ? `<div class="text-[11px] text-slate-500 truncate">${escapeHtml(s.notes)}</div>` : ''}
            </div>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <span class="text-xs font-bold text-emerald-700 tabular-nums">${formatCurrency(s.cost_price)}</span>
            ${s.supplier_phone ? `<a href="${waUrl}" target="_blank" class="p-1 rounded text-emerald-600 hover:bg-emerald-50" data-tooltip="WhatsApp do fornecedor" aria-label="WhatsApp do fornecedor">${ICONS.chat}</a>` : ''}
            <button onclick="unlinkSupplier(${m.id}, ${s.supplier_id})" class="p-1 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50" data-tooltip="Desvincular" aria-label="Desvincular">${ICONS.x}</button>
          </div>
        </div>
      `;
    }).join('') : `<div class="text-xs text-slate-500 py-2">Nenhum fornecedor vinculado.</div>`;

    const variationsHtml = photos.length > 0 ? photos.map((p, idx) => {
      const isSelected = primaryPhoto && p.id === primaryPhoto.id;
      return `
        <button type="button"
          id="cardVarBtn_${m.id}_${p.id}"
          data-model-var="${m.id}"
          onclick="selectCardVariation(${m.id}, ${p.id})"
          class="inline-flex items-center gap-1.5 pl-1 pr-2.5 py-1 rounded-lg border text-xs font-medium transition cursor-pointer ${isSelected ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'}"
          data-tooltip="Ver foto da cor ${escapeHtml(p.color || 'Padrão')}" aria-label="Ver foto da cor ${escapeHtml(p.color || 'Padrão')}">
          <img src="${escapeHtml(p.url)}" class="w-5 h-5 rounded object-cover border border-slate-200 bg-slate-50 shrink-0" alt="">
          <span class="truncate max-w-[110px]">${escapeHtml(p.color || 'Padrão')}</span>
        </button>
      `;
    }).join('') : `<span class="text-xs text-slate-500">Nenhuma variação de cor vinculada.</span>`;

    const lastUpdatedText = m.last_price_updated_at ? formatDateTime(m.last_price_updated_at) : 'Nunca alterado';

    return `
      <div class="bg-white rounded-xl border border-slate-200 shadow-xs flex flex-col overflow-hidden">
        <!-- Header -->
        <div class="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between gap-3">
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-500">${escapeHtml(m.brand || 'Sem Marca')}</span>
              <select onchange="quickUpdateModelCategory(${m.id}, this.value)"
                class="px-1.5 py-0.5 rounded text-[10px] font-semibold border cursor-pointer focus:outline-none ${MODEL_CATEGORIES[m.category]?.badgeClass || 'bg-white text-slate-500 border-slate-200 border-dashed'}"
                data-tooltip="Definir ou alterar categoria do calçado" aria-label="Categoria do modelo">
                <option value="" ${!m.category ? 'selected' : ''}>+ Categoria</option>
                <option value="chinelo" ${m.category === 'chinelo' ? 'selected' : ''}>Chinelo</option>
                <option value="infantil_bebe" ${m.category === 'infantil_bebe' ? 'selected' : ''}>Infantil / Bebê</option>
                <option value="adulto" ${m.category === 'adulto' ? 'selected' : ''}>Adulto</option>
              </select>
            </div>
            <h3 class="text-base font-bold text-slate-900 truncate mt-0.5 hover:text-slate-700 transition cursor-pointer" onclick="openModelProfile(${m.id})">${escapeHtml(m.name)}</h3>
            ${m.is_special_grade ? `
              <div class="mt-1">
                <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200">
                  Grade Especial (${m.pairs_per_grade || 12} pares)${m.special_grade_notes ? ': ' + escapeHtml(m.special_grade_notes) : ''}
                </span>
              </div>
            ` : ''}
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <button onclick="openModelProfile(${m.id})" class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition" data-tooltip="Abrir perfil e gerenciar variações de cor" aria-label="Abrir perfil e gerenciar variações de cor">
              ${ICONS.edit}
              <span>Perfil</span>
            </button>
            <button onclick="deleteModel(${m.id})" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition" data-tooltip="Excluir modelo" aria-label="Excluir modelo">
              ${ICONS.trash}
            </button>
          </div>
        </div>

        <!-- Product Variation Showcase -->
        <div class="relative bg-slate-50 border-b border-slate-100 h-64 sm:h-72 flex items-center justify-center overflow-hidden cursor-pointer group" onclick="openModelProfile(${m.id})">
          <img id="cardCover_${m.id}" src="${escapeHtml(coverUrl)}" alt="${escapeHtml(m.name)}" class="w-full h-full object-contain ${coverUrl.includes('sneaker-default.svg') ? 'p-8' : 'p-1'} transition group-hover:scale-105">
          <span id="cardColor_${m.id}" class="absolute bottom-2.5 left-3 px-2.5 py-1 rounded-md bg-white/95 border border-slate-200 text-[11px] font-semibold text-slate-700 shadow-xs">
            ${escapeHtml(coverColor)}
          </span>
        </div>

        <!-- Body -->
        <div class="p-5 space-y-4 flex-1 flex flex-col">
          <!-- Variations Selector -->
          <div>
            <div class="flex items-center justify-between mb-2">
              <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Variações de Cor (${photos.length})</span>
              <button onclick="openModelProfile(${m.id})" class="text-xs font-semibold text-slate-700 hover:text-slate-900 inline-flex items-center gap-1">
                ${ICONS.plus}
                <span>Gerenciar</span>
              </button>
            </div>
            <div class="flex flex-wrap gap-1.5">
              ${variationsHtml}
            </div>
          </div>

          <!-- Cost Box -->
          <div class="flex items-center justify-between gap-3 p-3.5 rounded-lg bg-slate-50 border border-slate-200/70">
            <div>
              <div class="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Último Custo</div>
              <div class="text-xl font-bold text-slate-900 tabular-nums mt-0.5">${formatCurrency(m.last_purchase_price)} <span class="text-xs font-normal text-slate-500">/ par</span></div>
              <div class="text-[11px] text-slate-500 mt-0.5">${formatCurrency((m.last_purchase_price || 0) * (m.pairs_per_grade || 12))} / grade (${m.pairs_per_grade || 12} pares)</div>
              <div class="text-[11px] text-slate-400 mt-0.5">Atualizado: ${lastUpdatedText}</div>
            </div>
            <button onclick="openUpdatePriceModal(${m.id}, '${escapeHtml(m.name)}', ${m.last_purchase_price})" class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 transition shrink-0">
              ${ICONS.edit}
              <span>Alterar</span>
            </button>
          </div>

          <!-- Suppliers -->
          <div>
            <div class="flex items-center justify-between mb-1.5">
              <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Fornecedores</span>
              <button onclick="openLinkSupplierModal(${m.id}, '${escapeHtml(m.name)}')" class="text-xs font-semibold text-slate-700 hover:text-slate-900 inline-flex items-center gap-1">
                ${ICONS.plus}
                <span>Vincular</span>
              </button>
            </div>
            <div class="bg-slate-50/50 rounded-lg border border-slate-100 px-3">
              ${suppliersHtml}
            </div>
          </div>

          ${m.description ? `<p class="text-xs text-slate-500 pt-2 border-t border-slate-100 mt-auto">${escapeHtml(m.description)}</p>` : ''}
        </div>
      </div>
    `;
  }).join('');
}

function selectCardVariation(modelId, photoId) {
  const model = state.models.find(m => Number(m.id) === Number(modelId));
  if (!model || !model.photos) return;
  const photo = model.photos.find(p => Number(p.id) === Number(photoId));
  if (!photo) return;

  const imgEl = document.getElementById(`cardCover_${modelId}`);
  const badgeEl = document.getElementById(`cardColor_${modelId}`);
  if (imgEl) imgEl.src = photo.url;
  if (badgeEl) badgeEl.textContent = photo.color || 'Padrão';

  document.querySelectorAll(`[data-model-var="${modelId}"]`).forEach(btn => {
    const active = btn.id === `cardVarBtn_${modelId}_${photoId}`;
    btn.className = `inline-flex items-center gap-1.5 pl-1 pr-2.5 py-1 rounded-lg border text-xs font-medium transition cursor-pointer ${active ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'}`;
  });
}

function toggleSpecialGradeFields(scope) {
  if (scope === 'new') {
    const chk = document.getElementById('modelIsSpecialGrade');
    const opts = document.getElementById('newModelSpecialGradeOptions');
    if (chk && opts) {
      opts.classList.toggle('hidden', !chk.checked);
    }
  } else if (scope === 'profile') {
    const chk = document.getElementById('profileEditIsSpecialGrade');
    const opts = document.getElementById('profileSpecialGradeOptions');
    if (chk && opts) {
      opts.classList.toggle('hidden', !chk.checked);
    }
  }
}

// --- NEW MODEL MODAL WITH COLOR VARIATIONS & DRAFT ---
const NEW_MODEL_DRAFT_KEY = 'sneakerflow_new_model_draft';
let newModelDraftMemory = null;

function hasMeaningfulModelDraft(draft) {
  if (!draft) return false;
  if ((draft.name || '').trim()) return true;
  if ((draft.brand || '').trim()) return true;
  if ((draft.price || '').trim()) return true;
  if ((draft.supplierId || '').trim()) return true;
  if ((draft.description || '').trim()) return true;
  if (draft.isSpecialGrade) return true;
  if (draft.pairsPerGrade && String(draft.pairsPerGrade) !== '12') return true;
  if ((draft.specialGradeNotes || '').trim()) return true;
  return Array.isArray(draft.variations) && draft.variations.some(v =>
    (v.color || '').trim() ||
    (v.cost_price !== undefined && v.cost_price !== '' && v.cost_price !== null) ||
    Boolean(v.photo_data)
  );
}

function collectNewModelDraft() {
  return {
    name: document.getElementById('modelName')?.value || '',
    brand: document.getElementById('modelBrand')?.value || '',
    category: document.getElementById('modelCategory')?.value || '',
    price: document.getElementById('modelLastPrice')?.value || '',
    supplierId: document.getElementById('modelSupplierSelect')?.value || '',
    description: document.getElementById('modelDescription')?.value || '',
    isSpecialGrade: Boolean(document.getElementById('modelIsSpecialGrade')?.checked),
    pairsPerGrade: document.getElementById('modelPairsPerGrade')?.value || '12',
    specialGradeNotes: document.getElementById('modelSpecialGradeNotes')?.value || '',
    variations: (newModelVariations || []).map(v => ({
      id: v.id,
      color: v.color || '',
      cost_price: v.cost_price ?? '',
      cut_type: v.cut_type || 'baixa',
      photo_data: v.photo_data || null,
      filename: v.filename || '',
      preview: v.preview || '/assets/sneaker-default.svg'
    }))
  };
}

function saveNewModelDraft() {
  const modal = document.getElementById('modalNewModel');
  if (!modal || !modal.classList.contains('active')) return;

  const draft = collectNewModelDraft();
  if (!hasMeaningfulModelDraft(draft)) {
    newModelDraftMemory = null;
    try { localStorage.removeItem(NEW_MODEL_DRAFT_KEY); } catch (_) {}
    return;
  }

  newModelDraftMemory = draft;
  try {
    const storageDraft = {
      ...draft,
      variations: draft.variations.map(v => {
        const keepInlinePhoto = v.photo_data && v.photo_data.length <= 200000;
        return {
          ...v,
          photo_data: keepInlinePhoto ? v.photo_data : null,
          preview: keepInlinePhoto ? v.preview : '/assets/sneaker-default.svg'
        };
      })
    };
    localStorage.setItem(NEW_MODEL_DRAFT_KEY, JSON.stringify(storageDraft));
  } catch (_) {}
}

function getNewModelDraft() {
  if (hasMeaningfulModelDraft(newModelDraftMemory)) {
    return newModelDraftMemory;
  }
  try {
    const raw = localStorage.getItem(NEW_MODEL_DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return hasMeaningfulModelDraft(parsed) ? parsed : null;
  } catch (_) {
    return null;
  }
}

function clearNewModelDraft() {
  newModelDraftMemory = null;
  try { localStorage.removeItem(NEW_MODEL_DRAFT_KEY); } catch (_) {}
  const banner = document.getElementById('newModelDraftBanner');
  if (banner) banner.classList.add('hidden');
}

function resetNewModelFormFresh() {
  document.getElementById('formNewModel').reset();
  const banner = document.getElementById('newModelDraftBanner');
  if (banner) banner.classList.add('hidden');
  const catEl = document.getElementById('modelCategory');
  if (catEl) {
    const activeCat = state.modelCategoryFilter;
    catEl.value = ['chinelo', 'infantil_bebe', 'adulto'].includes(activeCat) ? activeCat : '';
  }
  populateModelSupplier();
  const chk = document.getElementById('modelIsSpecialGrade');
  if (chk) chk.checked = false;
  const pairs = document.getElementById('modelPairsPerGrade');
  if (pairs) pairs.value = '12';
  const notes = document.getElementById('modelSpecialGradeNotes');
  if (notes) notes.value = '';
  const opts = document.getElementById('newModelSpecialGradeOptions');
  if (opts) opts.classList.add('hidden');
  newModelVariations = [];
  addNewModelVariationRow();
}

function discardNewModelDraft() {
  clearNewModelDraft();
  resetNewModelFormFresh();
  showToast('Rascunho descartado. Formulário limpo.');
}

function openNewModelModal() {
  const draft = getNewModelDraft();
  if (draft) {
    document.getElementById('formNewModel').reset();
    if (document.getElementById('modelName')) document.getElementById('modelName').value = draft.name || '';
    if (document.getElementById('modelBrand')) document.getElementById('modelBrand').value = draft.brand || '';
    if (document.getElementById('modelCategory')) document.getElementById('modelCategory').value = draft.category || '';
    if (document.getElementById('modelLastPrice')) document.getElementById('modelLastPrice').value = draft.price || '';
    populateModelSupplier(draft.supplierId || null);
    if (document.getElementById('modelDescription')) document.getElementById('modelDescription').value = draft.description || '';

    const chk = document.getElementById('modelIsSpecialGrade');
    if (chk) chk.checked = Boolean(draft.isSpecialGrade);
    const pairs = document.getElementById('modelPairsPerGrade');
    if (pairs) pairs.value = draft.pairsPerGrade || '12';
    const notes = document.getElementById('modelSpecialGradeNotes');
    if (notes) notes.value = draft.specialGradeNotes || '';
    const opts = document.getElementById('newModelSpecialGradeOptions');
    if (opts) opts.classList.toggle('hidden', !draft.isSpecialGrade);

    newModelVariations = (Array.isArray(draft.variations) && draft.variations.length > 0)
      ? draft.variations.map(v => ({ ...v }))
      : [];
    if (newModelVariations.length === 0) {
      addNewModelVariationRow();
    } else {
      renderNewModelVariations();
    }

    const banner = document.getElementById('newModelDraftBanner');
    if (banner) banner.classList.remove('hidden');
  } else {
    resetNewModelFormFresh();
  }
  openModal('modalNewModel');
}

function addNewModelVariationRow() {
  const id = 'var_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6);
  newModelVariations.push({
    id,
    color: '',
    cost_price: '',
    cut_type: 'baixa',
    photo_data: null,
    filename: '',
    preview: '/assets/sneaker-default.svg'
  });
  renderNewModelVariations();
  saveNewModelDraft();
}

function removeNewModelVariationRow(id) {
  newModelVariations = newModelVariations.filter(v => v.id !== id);
  renderNewModelVariations();
  saveNewModelDraft();
}

function updateNewModelVariationField(id, field, val) {
  const item = newModelVariations.find(v => v.id === id);
  if (item) {
    item[field] = val;
    saveNewModelDraft();
  }
}

function handleNewModelVarFile(id, event) {
  const file = event.target.files[0];
  if (!file) return;
  const item = newModelVariations.find(v => v.id === id);
  if (!item) return;

  item.filename = file.name;
  const reader = new FileReader();
  reader.onload = (ev) => {
    item.photo_data = ev.target.result;
    item.preview = ev.target.result;
    renderNewModelVariations();
    saveNewModelDraft();
  };
  reader.readAsDataURL(file);
}

function renderNewModelVariations() {
  const container = document.getElementById('newModelVariationsContainer');
  if (!container) return;

  if (newModelVariations.length === 0) {
    container.innerHTML = `<div class="text-xs text-slate-500 py-3 text-center rounded-lg border border-dashed border-slate-200">Nenhuma variação adicionada. Clique em Adicionar Variação acima.</div>`;
    return;
  }

  container.innerHTML = newModelVariations.map(v => `
    <div class="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center p-2.5 rounded-lg bg-slate-50 border border-slate-200">
      <div class="sm:col-span-5">
        <input type="text" placeholder="Cor (ex: Preto / Vinho)" value="${escapeHtml(v.color)}" oninput="updateNewModelVariationField('${v.id}', 'color', this.value)" class="w-full px-2.5 py-1.5 rounded-md border border-slate-300 bg-white text-xs focus:outline-none focus:border-slate-900">
      </div>
      <div class="sm:col-span-3">
        <input type="number" step="0.01" min="0" placeholder="Custo R$ (Opcional)" value="${v.cost_price || ''}" oninput="updateNewModelVariationField('${v.id}', 'cost_price', this.value)" class="w-full px-2 py-1.5 rounded-md border border-slate-300 bg-white text-xs tabular-nums focus:outline-none focus:border-slate-900" data-tooltip="Deixe vazio se for o mesmo custo padrão do calçado">
      </div>
      <div class="sm:col-span-3 flex items-center gap-2">
        <img src="${escapeHtml(v.preview)}" alt="" class="w-8 h-8 rounded-md object-cover border border-slate-200 bg-white shrink-0">
        <label class="flex-1 text-center px-2 py-1.5 rounded-md border border-slate-300 bg-white hover:bg-slate-100 text-xs font-medium text-slate-700 cursor-pointer truncate transition">
          <span>${v.photo_data ? 'Trocar' : 'Foto'}</span>
          <input type="file" accept="image/*" class="hidden" onchange="handleNewModelVarFile('${v.id}', event)">
        </label>
      </div>
      <div class="sm:col-span-1 text-right">
        <button type="button" onclick="removeNewModelVariationRow('${v.id}')" class="p-1.5 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition" data-tooltip="Remover variação" aria-label="Remover variação">
          ${ICONS.x}
        </button>
      </div>
    </div>
  `).join('');
}

async function handleCreateModel(e) {
  e.preventDefault();
  if (!validateFormFields(e.currentTarget || e.target)) return;
  const name = document.getElementById('modelName').value.trim();
  const brand = document.getElementById('modelBrand').value.trim();
  const category = document.getElementById('modelCategory')?.value || '';
  const price = document.getElementById('modelLastPrice').value;
  const supplierId = document.getElementById('modelSupplierSelect').value;
  const desc = document.getElementById('modelDescription').value.trim();
  const isSpecialGrade = document.getElementById('modelIsSpecialGrade')?.checked ? 1 : 0;
  const pairsPerGrade = Math.max(1, Number(document.getElementById('modelPairsPerGrade')?.value) || 12);
  const specialGradeNotes = document.getElementById('modelSpecialGradeNotes')?.value.trim() || '';

  const variations = newModelVariations
    .filter(v => v.color.trim() || v.photo_data)
    .map((v, idx) => ({
      color: v.color.trim() || 'Padrão',
      cost_price: (v.cost_price !== undefined && v.cost_price !== '' && !isNaN(Number(v.cost_price))) ? Number(v.cost_price) : null,
      cut_type: v.cut_type || 'baixa',
      photo_data: v.photo_data,
      filename: v.filename,
      is_primary: idx === 0 ? 1 : 0
    }));

  await withFormSubmitLock(document.getElementById('formNewModel'), async () => {
    try {
      const res = await fetch('/api/models', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          brand,
          category,
          last_purchase_price: Number(price) || 0,
          supplier_id: supplierId ? Number(supplierId) : null,
          description: desc,
          is_special_grade: isSpecialGrade,
          pairs_per_grade: pairsPerGrade,
          special_grade_notes: specialGradeNotes,
          variations
        })
      });

      if (res.ok) {
        showToast('Modelo cadastrado com sucesso.');
        clearNewModelDraft();
        resetNewModelFormFresh();
        closeModal('modalNewModel');
        await loadModels();
      } else {
        const err = await res.json();
        showToast(err.error || 'Erro ao cadastrar modelo.', 'error');
      }
    } catch (err) {
      showToast('Erro de conexão.', 'error');
    }
  });
}

// --- PRODUCT PROFILE MODAL (VARIATIONS & PHOTOS) ---
async function openModelProfile(modelId, selectedVariationId = null) {
  activeProfileModelId = Number(modelId);
  activeProfileVariationId = selectedVariationId;
  profileNewVarPhotoBase64 = null;
  profileNewVarPhotoName = '';

  const formAdd = document.getElementById('formAddVariation');
  if (formAdd) formAdd.reset();
  const newPrev = document.getElementById('newVarPhotoPreview');
  if (newPrev) {
    newPrev.src = '/assets/sneaker-default.svg';
    newPrev.classList.add('hidden');
  }
  const newLbl = document.getElementById('newVarPhotoLabel');
  if (newLbl) newLbl.textContent = 'Escolher foto';

  try {
    const res = await fetch(`/api/models/${modelId}`);
    if (!res.ok) {
      showToast('Não foi possível abrir o perfil do produto.', 'error');
      return;
    }
    const model = await res.json();
    renderModelProfile(model);
    openModal('modalModelProfile');
  } catch (err) {
    showToast('Erro ao carregar perfil do produto.', 'error');
  }
}

function renderModelProfile(model) {
  document.getElementById('profileModelId').value = model.id;
  document.getElementById('profileModelBrand').textContent = model.brand || 'Sem Marca';
  document.getElementById('profileModelTitle').textContent = model.name;
  document.getElementById('profileEditName').value = model.name || '';
  document.getElementById('profileEditBrand').value = model.brand || '';
  const profileCatEl = document.getElementById('profileEditCategory');
  if (profileCatEl) profileCatEl.value = model.category || '';
  document.getElementById('profileEditDesc').value = model.description || '';

  const isSpecial = Number(model.is_special_grade) === 1;
  const chkEl = document.getElementById('profileEditIsSpecialGrade');
  const pairsEl = document.getElementById('profileEditPairsPerGrade');
  const notesEl = document.getElementById('profileEditSpecialNotes');
  const optEl = document.getElementById('profileSpecialGradeOptions');
  if (chkEl) chkEl.checked = isSpecial;
  if (pairsEl) pairsEl.value = model.pairs_per_grade || 12;
  if (notesEl) notesEl.value = model.special_grade_notes || '';
  if (optEl) optEl.classList.toggle('hidden', !isSpecial);

  const photos = model.photos || [];
  let activeVar = photos.find(p => Number(p.id) === Number(activeProfileVariationId))
    || photos.find(p => p.is_primary === 1)
    || photos[0]
    || null;

  activeProfileVariationId = activeVar ? activeVar.id : null;

  // Showcase
  const showcaseImg = document.getElementById('profileShowcaseImg');
  const activeColorEl = document.getElementById('profileActiveVarColor');
  const activeCutEl = document.getElementById('profileActiveVarCut');
  const activePrimaryEl = document.getElementById('profileActiveVarPrimary');

  if (activeVar) {
    showcaseImg.src = activeVar.url;
    activeColorEl.textContent = activeVar.color || 'Padrão';
    activeCutEl.textContent = 'Variação de cor';
    activePrimaryEl.classList.toggle('hidden', activeVar.is_primary !== 1);
  } else {
    showcaseImg.src = '/assets/sneaker-default.svg';
    activeColorEl.textContent = 'Nenhuma variação cadastrada';
    activeCutEl.textContent = 'Adicione uma cor e foto ao lado';
    activePrimaryEl.classList.add('hidden');
  }

  // Variation selector pills
  const pillsContainer = document.getElementById('profileVariationPills');
  if (photos.length === 0) {
    pillsContainer.innerHTML = `<span class="text-xs text-slate-500">Sem variações vinculadas.</span>`;
  } else {
    pillsContainer.innerHTML = photos.map(p => {
      const isAct = activeVar && p.id === activeVar.id;
      return `
        <button type="button" onclick="selectProfileVariation(${model.id}, ${p.id})"
          class="inline-flex items-center gap-2 pl-1.5 pr-3 py-1.5 rounded-lg border text-xs font-semibold transition cursor-pointer ${isAct ? 'bg-slate-900 text-white border-slate-900 shadow-xs' : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'}">
          <img src="${escapeHtml(p.url)}" class="w-6 h-6 rounded object-cover border border-slate-200 bg-slate-50" alt="">
          <span>${escapeHtml(p.color || 'Padrão')}</span>
        </button>
      `;
    }).join('');
  }

  // Manageable variations list
  const listContainer = document.getElementById('profileVariationsList');
  if (photos.length === 0) {
    listContainer.innerHTML = `
      <div class="p-6 text-center text-xs text-slate-500 rounded-xl border border-dashed border-slate-200">
        Nenhuma variação cadastrada neste produto. Utilize o formulário acima para vincular uma cor e sua foto.
      </div>
    `;
  } else {
    listContainer.innerHTML = photos.map(p => {
      const isDefaultImg = !p.url || p.url.includes('sneaker-default.svg');
      return `
      <div class="p-3.5 rounded-xl border ${p.is_primary === 1 ? 'border-slate-400 bg-slate-50/70 ring-1 ring-slate-300' : 'border-slate-200 bg-white'} space-y-2.5">
        <div class="flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
          <div class="flex items-center gap-2.5 min-w-0">
            <div class="relative group shrink-0">
              <img src="${escapeHtml(p.url)}" onclick="selectProfileVariation(${model.id}, ${p.id})" class="w-10 h-10 rounded-lg object-cover border ${isDefaultImg ? 'border-amber-300 bg-amber-50' : 'border-slate-200 bg-slate-50'} cursor-pointer" alt="${escapeHtml(p.color || '')}">
              <label class="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 rounded-lg flex items-center justify-center cursor-pointer transition text-white" data-tooltip="Trocar foto">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><circle cx="12" cy="13" r="3"/></svg>
                <input type="file" accept="image/*" class="hidden" onchange="handleVariationReplacePhoto(${p.id}, event, ${model.id})">
              </label>
            </div>
            <span class="text-xs font-bold text-slate-900 truncate">${escapeHtml(p.color || 'Padrão')}</span>
            ${p.is_primary === 1 ? `<span class="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-slate-900 text-white shrink-0">Capa</span>` : ''}
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            ${p.is_primary !== 1
              ? `<button type="button" onclick="setVariationPrimary(${p.id})" class="px-2.5 py-1 rounded-md border border-slate-200 bg-white hover:bg-slate-100 text-[11px] font-medium text-slate-600 transition" data-tooltip="Definir como capa do produto">Definir Capa</button>`
              : ''}
            <button type="button" onclick="deleteVariationInProfile(${p.id})" class="p-1.5 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition" data-tooltip="Excluir variação" aria-label="Excluir variação">
              ${ICONS.trash}
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end">
          <div class="sm:col-span-5">
            <label class="block text-[10px] font-semibold uppercase tracking-wider text-slate-500 mb-1">Nome da Cor / Variação</label>
            <input type="text" id="varColor_${p.id}" value="${escapeHtml(p.color || '')}" placeholder="Ex: Preto / Branco" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-900 focus:outline-none focus:border-slate-900">
          </div>
          <div class="sm:col-span-4">
            <label class="block text-[10px] font-semibold uppercase tracking-wider text-slate-500 mb-1">Custo do Par (R$)</label>
            <input type="number" step="0.01" min="0" id="varCost_${p.id}" value="${p.cost_price !== null && p.cost_price !== undefined ? p.cost_price : ''}" placeholder="Padrão (${formatCurrency(model.last_purchase_price)})" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs tabular-nums text-slate-900 focus:outline-none focus:border-slate-900" data-tooltip="Deixe em branco para usar o custo padrão do calçado">
          </div>
          <div class="sm:col-span-3 flex items-center gap-1.5">
            <label class="flex-1 text-center px-2 py-1.5 rounded-lg border text-[11px] font-semibold cursor-pointer transition ${isDefaultImg ? 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-600' : 'border-slate-300 bg-white hover:bg-slate-50 text-slate-700'}" data-tooltip="Trocar foto desta cor">
              <span>${isDefaultImg ? '+ Foto' : 'Trocar foto'}</span>
              <input type="file" accept="image/*" class="hidden" onchange="handleVariationReplacePhoto(${p.id}, event, ${model.id})">
            </label>
            <button type="button" onclick="saveVariationChanges(${p.id})" class="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-[11px] font-semibold text-white transition" data-tooltip="Salvar alteração desta cor e custo">
              Salvar
            </button>
          </div>
        </div>
      </div>
      `;
    }).join('');
  }
}

async function selectProfileVariation(modelId, variationId) {
  activeProfileVariationId = Number(variationId);
  const res = await fetch(`/api/models/${modelId}`);
  if (res.ok) {
    const model = await res.json();
    renderModelProfile(model);
  }
}

function zoomProfileShowcase() {
  const src = document.getElementById('profileShowcaseImg')?.src;
  const title = document.getElementById('profileModelTitle')?.textContent || 'Foto do Produto';
  const subtitle = document.getElementById('profileActiveVarColor')?.textContent || '';
  if (src) zoomImage(src, title, subtitle);
}

async function handleUpdateModelProfile(e) {
  e.preventDefault();
  const form = e.currentTarget || e.target;
  if (!validateFormFields(form)) return;
  const modelId = document.getElementById('profileModelId').value;
  const name = document.getElementById('profileEditName').value.trim();
  const brand = document.getElementById('profileEditBrand').value.trim();
  const category = document.getElementById('profileEditCategory')?.value || '';
  const description = document.getElementById('profileEditDesc').value.trim();
  const isSpecialGrade = document.getElementById('profileEditIsSpecialGrade')?.checked ? 1 : 0;
  const pairsPerGrade = Math.max(1, Number(document.getElementById('profileEditPairsPerGrade')?.value) || 12);
  const specialGradeNotes = document.getElementById('profileEditSpecialNotes')?.value.trim() || '';

  await withFormSubmitLock(form, async () => {
    try {
      const res = await fetch(`/api/models/${modelId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          brand,
          category,
          description,
          is_special_grade: isSpecialGrade,
          pairs_per_grade: pairsPerGrade,
          special_grade_notes: specialGradeNotes
        })
      });
      if (res.ok) {
        const updated = await res.json();
        renderModelProfile(updated);
        await loadModels();
        showToast('Dados do produto atualizados.');
      } else {
        const err = await res.json();
        showToast(err.error || 'Erro ao atualizar produto.', 'error');
      }
    } catch (err) {
      showToast('Erro de conexão.', 'error');
    }
  });
}

function handleProfileNewVarPhoto(event) {
  const file = event.target.files[0];
  if (!file) return;
  profileNewVarPhotoName = file.name;
  const reader = new FileReader();
  reader.onload = (ev) => {
    profileNewVarPhotoBase64 = ev.target.result;
    const prev = document.getElementById('newVarPhotoPreview');
    if (prev) {
      prev.src = profileNewVarPhotoBase64;
      prev.classList.remove('hidden');
    }
    const lbl = document.getElementById('newVarPhotoLabel');
    if (lbl) lbl.textContent = 'Selecionada';
  };
  reader.readAsDataURL(file);
}

function toggleProfileSpecialGradeOptions(checked) {
  const optEl = document.getElementById('profileSpecialGradeOptions');
  if (optEl) optEl.classList.toggle('hidden', !checked);
}

async function handleAddModelVariation(e) {
  e.preventDefault();
  if (!validateFormFields(e.currentTarget || e.target)) return;
  const modelId = document.getElementById('profileModelId').value;
  const color = document.getElementById('newVarColor').value.trim();
  const costRaw = document.getElementById('newVarCost')?.value.trim();
  const cost_price = (costRaw !== '' && costRaw !== null && !isNaN(Number(costRaw))) ? Number(costRaw) : null;

  if (!color) {
    showToast('Informe a cor da variação.', 'error');
    return;
  }

  await withFormSubmitLock(document.getElementById('formAddVariation'), async () => {
    try {
      const res = await fetch(`/api/models/${modelId}/variations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          color,
          cost_price,
          photo_data: profileNewVarPhotoBase64,
          filename: profileNewVarPhotoName
        })
      });
      if (res.ok) {
        const created = await res.json();
        profileNewVarPhotoBase64 = null;
        profileNewVarPhotoName = '';
        document.getElementById('formAddVariation').reset();
        const prev = document.getElementById('newVarPhotoPreview');
        if (prev) {
          prev.src = '/assets/sneaker-default.svg';
          prev.classList.add('hidden');
        }
        const lbl = document.getElementById('newVarPhotoLabel');
        if (lbl) lbl.textContent = 'Escolher foto';
        await loadModels();
        await openModelProfile(modelId, created.id);
        showToast('Variação de cor vinculada com sucesso.');
      } else {
        const err = await res.json();
        showToast(err.error || 'Erro ao adicionar variação.', 'error');
      }
    } catch (err) {
      showToast('Erro ao vincular variação.', 'error');
    }
  }, 'Vinculando...');
}

async function saveVariationChanges(photoId) {
  const color = document.getElementById(`varColor_${photoId}`)?.value.trim();
  const costRaw = document.getElementById(`varCost_${photoId}`)?.value.trim();
  const cost_price = (costRaw !== '' && costRaw !== null && !isNaN(Number(costRaw))) ? Number(costRaw) : null;

  if (!color) {
    showToast('O nome da cor não pode ficar vazio.', 'error');
    return;
  }

  try {
    const res = await fetch(`/api/photos/${photoId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ color, cost_price })
    });
    if (res.ok) {
      await loadModels();
      await openModelProfile(activeProfileModelId, photoId);
      showToast('Variação atualizada com sucesso.');
    } else {
      showToast('Erro ao salvar variação.', 'error');
    }
  } catch (err) {
    showToast('Erro de conexão.', 'error');
  }
}

function handleVariationReplacePhoto(photoId, event, modelId = null) {
  const targetModelId = modelId || activeProfileModelId;
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = async (ev) => {
    try {
      const res = await fetch(`/api/photos/${photoId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          photo_data: ev.target.result,
          filename: file.name
        })
      });
      if (res.ok) {
        await loadModels();
        if (targetModelId) {
          await openModelProfile(targetModelId, photoId);
        }
        showToast('Foto da variação vinculada com sucesso.');
      } else {
        showToast('Erro ao atualizar foto.', 'error');
      }
    } catch (err) {
      showToast('Erro ao enviar foto.', 'error');
    }
  };
  reader.readAsDataURL(file);
}

async function setVariationPrimary(photoId) {
  try {
    const res = await fetch(`/api/photos/${photoId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ is_primary: 1 })
    });
    if (res.ok) {
      await loadModels();
      await openModelProfile(activeProfileModelId, photoId);
      showToast('Variação definida como capa do produto.');
    }
  } catch (err) {
    showToast('Erro ao definir capa.', 'error');
  }
}

async function deleteVariationInProfile(photoId) {
  const ok = await openConfirmModal({
    title: 'Remover variação',
    message: 'Deseja remover esta variação de cor e sua foto?',
    confirmText: 'Remover Variação',
    danger: true
  });
  if (!ok) return;
  try {
    const res = await fetch(`/api/photos/${photoId}`, { method: 'DELETE' });
    if (res.ok) {
      await loadModels();
      await openModelProfile(activeProfileModelId);
      showToast('Variação removida.');
    }
  } catch (err) {
    showToast('Erro ao remover variação.', 'error');
  }
}

async function deleteModel(modelId) {
  const ok = await openConfirmModal({
    title: 'Excluir modelo',
    message: 'Deseja excluir este modelo permanentemente?',
    confirmText: 'Excluir Modelo',
    danger: true
  });
  if (!ok) return;
  try {
    const res = await fetch(`/api/models/${modelId}`, { method: 'DELETE' });
    if (res.ok) {
      showToast('Modelo excluído.');
      await loadModels();
    }
  } catch (err) {
    showToast('Erro ao excluir modelo.', 'error');
  }
}

function openUpdatePriceModal(modelId, modelName, currentPrice) {
  document.getElementById('updatePriceModelId').value = modelId;
  document.getElementById('updatePriceModelTitle').textContent = `Modelo: ${modelName}`;
  document.getElementById('updatePriceNewVal').value = currentPrice || '';
  document.getElementById('updatePriceNotes').value = '';

  const sel = document.getElementById('updatePriceSupplierSelect');
  sel.innerHTML = '<option value="">Sem fornecedor específico</option>';
  state.contacts.filter(c => c.type === 'fornecedor').forEach(s => {
    const opt = document.createElement('option');
    opt.value = s.id;
    opt.textContent = `${s.name}${s.phone ? ` (${s.phone})` : ''}`;
    sel.appendChild(opt);
  });

  openModal('modalUpdatePrice');
}

async function handleUpdatePrice(e) {
  e.preventDefault();
  const form = e.currentTarget || e.target;
  if (!validateFormFields(form)) return;
  const modelId = document.getElementById('updatePriceModelId').value;
  const newPrice = document.getElementById('updatePriceNewVal').value;
  const supplierId = document.getElementById('updatePriceSupplierSelect').value;
  const notes = document.getElementById('updatePriceNotes').value.trim();

  await withFormSubmitLock(form, async () => {
    try {
      const res = await fetch(`/api/models/${modelId}/price`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          new_price: Number(newPrice),
          supplier_id: supplierId ? Number(supplierId) : null,
          notes
        })
      });

      if (res.ok) {
        showToast('Preço de compra atualizado com sucesso.');
        closeModal('modalUpdatePrice');
        await loadModels();
      } else {
        const err = await res.json();
        showToast(err.error || 'Erro ao atualizar preço.', 'error');
      }
    } catch (err) {
      showToast('Erro ao atualizar preço.', 'error');
    }
  });
}

function openLinkSupplierModal(modelId, modelName = '') {
  document.getElementById('linkSupplierModelId').value = modelId;
  const titleEl = document.getElementById('linkSupplierModelTitle');
  if (titleEl) {
    if (!modelName) {
      const found = (state.models || []).find(m => Number(m.id) === Number(modelId));
      modelName = found ? found.name : `Modelo #${modelId}`;
    }
    titleEl.textContent = `Modelo: ${modelName}`;
  }
  document.getElementById('linkSupplierCost').value = '';
  document.getElementById('linkSupplierNotes').value = '';
  populateLinkSupplier();
  openModal('modalLinkSupplier');
}

async function handleLinkSupplier(e) {
  e.preventDefault();
  if (!validateFormFields(e.currentTarget || e.target)) {
    const supId = document.getElementById('linkSupplierSelect')?.value;
    if (!supId) openLinkSupplierDropdown();
    return;
  }
  const modelId = document.getElementById('linkSupplierModelId').value;
  const supplierId = document.getElementById('linkSupplierSelect').value;
  const cost = document.getElementById('linkSupplierCost').value;
  const notes = document.getElementById('linkSupplierNotes').value.trim();

  await withFormSubmitLock(document.getElementById('formLinkSupplier'), async () => {
    try {
      const res = await fetch(`/api/models/${modelId}/suppliers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          supplier_id: supplierId,
          cost_price: Number(cost),
          notes
        })
      });

      if (res.ok) {
        showToast('Fornecedor vinculado ao modelo.');
        closeModal('modalLinkSupplier');
        await loadModels();
      }
    } catch (err) {
      showToast('Erro ao vincular fornecedor.', 'error');
    }
  }, 'Vinculando...');
}

async function unlinkSupplier(modelId, supplierId) {
  const ok = await openConfirmModal({
    title: 'Desvincular fornecedor',
    message: 'Desvincular este fornecedor do modelo?',
    confirmText: 'Desvincular',
    danger: true
  });
  if (!ok) return;
  try {
    const res = await fetch(`/api/models/${modelId}/suppliers/${supplierId}`, { method: 'DELETE' });
    if (res.ok) {
      showToast('Fornecedor desvinculado.');
      await loadModels();
    }
  } catch (err) {
    showToast('Erro ao desvincular fornecedor.', 'error');
  }
}

function openUploadForModel(modelId) {
  document.getElementById('uploadModelSelect').value = modelId;
  openModal('modalBatchUpload');
}

function handleFileSelected(e) {
  const file = e.target.files[0];
  if (!file) return;

  state.selectedFileName = file.name;
  const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');
  state.models.forEach(m => {
    if (cleanName.toLowerCase().includes(m.name.toLowerCase())) {
      document.getElementById('uploadModelSelect').value = m.id;
      const rest = cleanName.toLowerCase().replace(m.name.toLowerCase(), '').trim();
      if (rest) {
        document.getElementById('uploadPhotoColor').value = rest.replace(/\b\w/g, l => l.toUpperCase());
      }
    }
  });

  const reader = new FileReader();
  reader.onload = (event) => {
    state.selectedFileBase64 = event.target.result;
    document.getElementById('uploadPreviewImg').src = state.selectedFileBase64;
    document.getElementById('uploadPreviewBox').classList.remove('hidden');
  };
  reader.readAsDataURL(file);
}

async function submitPhotoUpload() {
  if (!state.selectedFileBase64) {
    showToast('Selecione uma imagem primeiro.', 'error');
    return;
  }

  const modelId = document.getElementById('uploadModelSelect').value;
  const color = document.getElementById('uploadPhotoColor').value.trim() || 'Padrão';

  try {
    const res = await fetch('/api/upload', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        data: state.selectedFileBase64,
        filename: state.selectedFileName,
        model_id: modelId,
        color
      })
    });

    if (res.ok) {
      showToast('Foto salva e organizada com sucesso.');
      closeModal('modalBatchUpload');
      state.selectedFileBase64 = null;
      state.selectedFileName = '';
      document.getElementById('uploadPreviewBox').classList.add('hidden');
      document.getElementById('fileUploadInput').value = '';
      await loadModels();
    } else {
      showToast('Erro ao salvar foto.', 'error');
    }
  } catch (err) {
    showToast('Erro no envio da imagem.', 'error');
  }
}

async function deletePhoto(photoId) {
  const ok = await openConfirmModal({
    title: 'Excluir foto',
    message: 'Deseja excluir esta foto?',
    confirmText: 'Excluir Foto',
    danger: true
  });
  if (!ok) return;
  try {
    const res = await fetch(`/api/photos/${photoId}`, { method: 'DELETE' });
    if (res.ok) {
      showToast('Foto removida.');
      await loadModels();
    }
  } catch (err) {
    showToast('Erro ao remover foto.', 'error');
  }
}

function zoomImage(url, title = 'Visualização da Imagem', subtitle = '') {
  if (!url) return;
  const imgEl = document.getElementById('imageLightboxImg');
  const titleEl = document.getElementById('imageLightboxTitle');
  const subEl = document.getElementById('imageLightboxSubtitle');
  if (!imgEl) {
    window.open(url, '_blank');
    return;
  }

  imgEl.src = url;
  if (titleEl) titleEl.textContent = title || 'Visualização da Imagem';
  if (subEl) {
    if (subtitle && subtitle.trim()) {
      subEl.textContent = subtitle.trim();
      subEl.classList.remove('hidden');
    } else {
      subEl.textContent = '';
      subEl.classList.add('hidden');
    }
  }
  openModal('modalImageLightbox');
}

// ========================================================
// 4. CONTACTS: CLIENTES & FORNECEDORES (CREATE & EDIT)
// ========================================================
async function loadContacts() {
  try {
    const res = await fetch('/api/contacts');
    if (!res.ok) return;
    const contacts = await res.json();
    state.contacts = contacts;
    document.getElementById('countContacts').textContent = contacts.length;

    const supSel = document.getElementById('modelSupplierSelect');
    if (supSel && supSel.tagName === 'SELECT') {
      supSel.innerHTML = '<option value="">Selecione um fornecedor...</option>' +
        contacts.filter(c => c.type === 'fornecedor').map(s => `<option value="${s.id}">${escapeHtml(s.name)}</option>`).join('');
    }

    applyContactFilters();
    if (typeof populateGeneratorFreightCarriers === 'function') {
      populateGeneratorFreightCarriers();
    }
  } catch (err) {
    console.error('Error loading contacts:', err);
  }
}

const CONTACT_TYPES_META = {
  cliente: { label: 'Cliente', badgeClass: 'bg-emerald-50 text-emerald-700 border border-emerald-200/70' },
  fornecedor: { label: 'Fornecedor', badgeClass: 'bg-blue-50 text-blue-700 border border-blue-200/70' },
  transportadora: { label: 'Transportadora', badgeClass: 'bg-amber-50 text-amber-800 border border-amber-200/80' }
};

function parseFreightNumInput(val) {
  const clean = String(val ?? '').trim();
  if (!clean) return null;
  const num = Number(clean);
  return (!isNaN(num) && num >= 0) ? num : null;
}

function toggleContactFreightFields(prefix) {
  const typeEl = document.getElementById(`${prefix}Type`);
  const isTransporter = typeEl && typeEl.value === 'transportadora';
  const boxEl = document.getElementById(`${prefix}FreightFields`);
  const phoneEl = document.getElementById(`${prefix}Phone`);
  const phoneLabel = document.getElementById(`${prefix}PhoneLabel`);

  if (boxEl) boxEl.classList.toggle('hidden', !isTransporter);
  if (phoneEl) phoneEl.required = !isTransporter;
  if (phoneLabel) {
    phoneLabel.textContent = isTransporter
      ? 'Telefone / WhatsApp (opcional para transportadora)'
      : 'Telefone / WhatsApp *';
  }
}

function populateContactFreightFields(prefix, contact = null) {
  const rules = (contact && contact.freight_rules && typeof contact.freight_rules === 'object')
    ? contact.freight_rules
    : {};
  const setVal = (id, v) => {
    const el = document.getElementById(id);
    if (el) el.value = v;
  };

  setVal(`${prefix}FreightRatePair`, contact && Number(contact.freight_rate_pair) > 0 ? Number(contact.freight_rate_pair).toFixed(2) : '');
  setVal(`${prefix}FreightDestination`, rules.destination || 'Barracão');
  setVal(`${prefix}FreightAdulto`, (rules.adulto !== null && rules.adulto !== undefined) ? Number(rules.adulto).toFixed(2) : '');
  setVal(`${prefix}FreightInfantil`, (rules.infantil_bebe !== null && rules.infantil_bebe !== undefined) ? Number(rules.infantil_bebe).toFixed(2) : '');
  setVal(`${prefix}FreightChinelo`, (rules.chinelo !== null && rules.chinelo !== undefined) ? Number(rules.chinelo).toFixed(2) : '');
  setVal(`${prefix}FreightRuleNotes`, rules.rule_notes || '');
  toggleContactFreightFields(prefix);
}

function readContactFreightFields(prefix) {
  return {
    freight_rate_pair: Math.max(0, Number(document.getElementById(`${prefix}FreightRatePair`)?.value) || 0),
    freight_rules: {
      destination: (document.getElementById(`${prefix}FreightDestination`)?.value || '').trim() || 'Barracão',
      adulto: parseFreightNumInput(document.getElementById(`${prefix}FreightAdulto`)?.value),
      infantil_bebe: parseFreightNumInput(document.getElementById(`${prefix}FreightInfantil`)?.value),
      chinelo: parseFreightNumInput(document.getElementById(`${prefix}FreightChinelo`)?.value),
      rule_notes: (document.getElementById(`${prefix}FreightRuleNotes`)?.value || '').trim()
    }
  };
}

function formatFreightSummaryLine(contact) {
  const baseRate = Number(contact?.freight_rate_pair) || 0;
  const rules = contact?.freight_rules || {};
  const parts = [];
  if (rules.adulto !== null && rules.adulto !== undefined) parts.push(`Adulto: ${formatCurrency(rules.adulto)}`);
  if (rules.infantil_bebe !== null && rules.infantil_bebe !== undefined) parts.push(`Infantil: ${formatCurrency(rules.infantil_bebe)}`);
  if (rules.chinelo !== null && rules.chinelo !== undefined) parts.push(`Chinelo: ${formatCurrency(rules.chinelo)}`);
  return { baseRate, rules, categoryParts: parts };
}

const CONTACT_NATIONALITIES = {
  brasil: { code: 'BR', label: 'Brasil', badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200/80' },
  argentina: { code: 'AR', label: 'Argentina', badgeClass: 'bg-sky-50 text-sky-700 border-sky-200/80' },
  paraguai: { code: 'PY', label: 'Paraguai', badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200/80' },
  uruguai: { code: 'UY', label: 'Uruguai', badgeClass: 'bg-blue-50 text-blue-700 border-blue-200/80' },
  outro: { code: 'EXT', label: 'Outro país', badgeClass: 'bg-slate-100 text-slate-700 border-slate-200' }
};

function getContactNationalityMeta(nationality) {
  const clean = normalizeSearchText(nationality);
  if (!clean) return CONTACT_NATIONALITIES.brasil;
  if (CONTACT_NATIONALITIES[clean]) return CONTACT_NATIONALITIES[clean];
  if (['brasileiro', 'brasileira', 'br'].includes(clean)) return CONTACT_NATIONALITIES.brasil;
  if (['argentino', 'ar'].includes(clean)) return CONTACT_NATIONALITIES.argentina;
  if (['paraguaio', 'paraguaia', 'py'].includes(clean)) return CONTACT_NATIONALITIES.paraguai;
  if (['uruguaio', 'uruguaia', 'uy'].includes(clean)) return CONTACT_NATIONALITIES.uruguai;
  return CONTACT_NATIONALITIES.outro;
}

function filterContactsType(type) {
  state.contactFilterType = type;
  document.getElementById('btnFilterClients').classList.toggle('active', type === 'cliente');
  document.getElementById('btnFilterSuppliers').classList.toggle('active', type === 'fornecedor');
  document.getElementById('btnFilterTransporters')?.classList.toggle('active', type === 'transportadora');
  document.getElementById('btnFilterAllContacts').classList.toggle('active', type === '');
  applyContactFilters();
}

function applyContactFilters() {
  const q = normalizeSearchText(document.getElementById('contactSearchInput')?.value || '');
  const filtered = state.contacts.filter(c => {
    const matchesType = !state.contactFilterType || c.type === state.contactFilterType;
    const natMeta = getContactNationalityMeta(c.nationality);
    const matchesQuery = !q ||
      normalizeSearchText(c.name).includes(q) ||
      normalizeSearchText(c.phone).includes(q) ||
      normalizeSearchText(c.notes).includes(q) ||
      normalizeSearchText(natMeta.label).includes(q) ||
      normalizeSearchText(natMeta.code).includes(q);
    return matchesType && matchesQuery;
  });
  renderContacts(filtered);
}

function renderContacts(contacts) {
  const container = document.getElementById('contactsGridContainer');
  if (!contacts || contacts.length === 0) {
    container.innerHTML = `
      <div class="col-span-full bg-white rounded-xl border border-slate-200 p-12 text-center shadow-xs">
        <p class="text-sm text-slate-500 mb-4">Nenhum contato encontrado.</p>
        <div class="flex flex-wrap items-center justify-center gap-2.5">
          <button onclick="openImportContactsModal()" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 transition">
            Importar Arquivo
          </button>
          <button onclick="openNewContactModal()" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 transition">
            Cadastrar Contato
          </button>
        </div>
      </div>
    `;
    return;
  }

  container.innerHTML = contacts.map(c => {
    const isClient = c.type === 'cliente';
    const isTransporter = c.type === 'transportadora';
    const typeMeta = CONTACT_TYPES_META[c.type] || CONTACT_TYPES_META.cliente;
    const waUrl = getWhatsAppUrl(c.phone);
    const hasDebt = isClient && c.total_debt > 0;
    const natMeta = getContactNationalityMeta(c.nationality);
    const freightInfo = isTransporter ? formatFreightSummaryLine(c) : null;

    return `
      <div class="bg-white rounded-xl border ${hasDebt ? 'border-rose-200' : 'border-slate-200'} p-5 shadow-xs flex flex-col justify-between gap-4 hover:border-slate-300 transition">
        <div class="flex items-start gap-3.5">
          <img src="${escapeHtml(c.photo_url || (isClient ? '/assets/client1.svg' : '/assets/supplier1.svg'))}"
            onclick="openContactProfileModal(${c.id})"
            class="w-11 h-11 rounded-full object-cover border border-slate-200 bg-slate-50 shrink-0 cursor-pointer hover:ring-2 hover:ring-slate-300 transition"
            alt="${escapeHtml(c.name)}" data-tooltip="Abrir perfil completo">
          <div class="min-w-0 flex-1">
            <div class="flex items-start justify-between gap-2">
              <h3 onclick="openContactProfileModal(${c.id})"
                class="text-sm font-bold text-slate-900 truncate cursor-pointer hover:text-slate-700 transition"
                data-tooltip="Abrir perfil completo">${escapeHtml(c.name)}</h3>
              <div class="flex items-center gap-1 shrink-0">
                ${!isTransporter ? `
                  <span class="px-1.5 py-0.5 rounded-md text-[10px] font-semibold uppercase tracking-wide border ${natMeta.badgeClass}" data-tooltip="Nacionalidade: ${escapeHtml(natMeta.label)}">
                    ${escapeHtml(natMeta.code)}
                  </span>
                ` : ''}
                <span class="px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase tracking-wide ${typeMeta.badgeClass}">
                  ${escapeHtml(typeMeta.label)}
                </span>
              </div>
            </div>
            <div class="flex items-center gap-2 text-xs text-slate-500 mt-1">
              <span class="inline-flex items-center gap-1.5 min-w-0 truncate">
                ${ICONS.phone}
                <span class="truncate">${escapeHtml(c.phone || 'Sem telefone')}</span>
              </span>
              ${!isTransporter ? `<span class="text-slate-300">·</span><span class="text-[11px] font-medium text-slate-600 shrink-0">${escapeHtml(natMeta.label)}</span>` : `<span class="text-slate-300">·</span><span class="text-[11px] font-medium text-slate-600 shrink-0">${escapeHtml(freightInfo.rules.destination || 'Barracão')}</span>`}
            </div>

            ${isClient ? `
              <div class="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-x-3.5 gap-y-1 text-xs">
                <span class="text-slate-500">Comprado: <strong class="text-slate-900 tabular-nums">${formatCurrency(c.total_spent)}</strong></span>
                ${hasDebt ? `<span class="text-rose-600 font-semibold tabular-nums">Pendente: ${formatCurrency(c.total_debt)}</span>` : '<span class="text-emerald-600 font-medium">Em dia</span>'}
              </div>
            ` : isTransporter ? `
              <div class="mt-3 pt-3 border-t border-slate-100 space-y-1 text-xs text-slate-600">
                <div>Frete padrão: <strong class="text-slate-900 tabular-nums">${formatCurrency(freightInfo.baseRate)}/par</strong></div>
                ${freightInfo.categoryParts.length ? `<div class="text-[11px] text-slate-500">${escapeHtml(freightInfo.categoryParts.join(' · '))}</div>` : ''}
              </div>
            ` : ''}

            ${c.notes ? `<p class="text-xs text-slate-500 mt-2 line-clamp-2">${escapeHtml(c.notes)}</p>` : ''}
          </div>
        </div>

        <div class="space-y-2.5 mt-auto">
          ${isClient ? `
            <button onclick="openClientOrdersModal(${c.id})" class="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-slate-800 bg-slate-50 border border-slate-200 hover:bg-slate-100 hover:border-slate-300 transition">
              <span class="inline-flex items-center gap-2">
                ${ICONS.clock}
                <span>Histórico de Pedidos</span>
              </span>
              <span class="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-600 tabular-nums">
                <span>${c.total_orders || 0} ${(c.total_orders || 0) === 1 ? 'pedido' : 'pedidos'}</span>
                <svg class="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
              </span>
            </button>
          ` : !isTransporter ? `
            <button onclick="openSupplierModelsModal(${c.id})" class="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-blue-900 bg-blue-50/70 border border-blue-200/80 hover:bg-blue-100/70 hover:border-blue-300 transition">
              <span class="inline-flex items-center gap-2">
                ${ICONS.box}
                <span>Modelos Vinculados</span>
              </span>
              <span class="inline-flex items-center gap-1.5 text-[11px] font-semibold text-blue-700 tabular-nums">
                <span>${c.supplied_models_count || 0} ${(c.supplied_models_count || 0) === 1 ? 'modelo' : 'modelos'}</span>
                <svg class="w-3.5 h-3.5 text-blue-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
              </span>
            </button>
          ` : ''}

          <div class="flex items-center justify-between gap-2 pt-2.5 border-t border-slate-100">
            <div>
              ${c.phone ? `
                <a href="${waUrl}" target="_blank" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 transition">
                  ${ICONS.chat}
                  <span>WhatsApp</span>
                </a>
              ` : ''}
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <button onclick="openContactProfileModal(${c.id})" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 transition">
                ${ICONS.edit}
                <span>Editar Perfil</span>
              </button>
              <button onclick="deleteContact(${c.id})" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition" data-tooltip="Excluir contato" aria-label="Excluir contato">
                ${ICONS.trash}
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function openNewContactModal() {
  document.getElementById('contactEditId').value = '';
  document.getElementById('contactCurrentPhoto').value = '';
  document.getElementById('modalContactTitle').textContent = 'Cadastrar Contato';
  document.getElementById('btnSubmitContact').textContent = 'Salvar Contato';
  document.getElementById('formNewContact').reset();

  const defaultType = ['fornecedor', 'transportadora'].includes(state.contactFilterType)
    ? state.contactFilterType
    : 'cliente';
  document.getElementById('contactType').value = defaultType;
  const natEl = document.getElementById('contactNationality');
  if (natEl) natEl.value = 'brasil';
  document.getElementById('contactPhotoPreview').src = defaultType === 'cliente' ? '/assets/client1.svg' : '/assets/supplier1.svg';
  state.selectedContactPhotoBase64 = null;
  state.selectedContactPhotoName = '';
  populateContactFreightFields('contact', null);

  openModal('modalNewContact');
}

function openEditContactModal(contactId) {
  const contact = state.contacts.find(c => Number(c.id) === Number(contactId));
  if (!contact) {
    showToast('Contato não encontrado.', 'error');
    return;
  }

  const typeMeta = CONTACT_TYPES_META[contact.type] || CONTACT_TYPES_META.cliente;
  document.getElementById('contactEditId').value = contact.id;
  document.getElementById('contactCurrentPhoto').value = contact.photo_url || '';
  document.getElementById('modalContactTitle').textContent = `Editar ${typeMeta.label}`;
  document.getElementById('btnSubmitContact').textContent = 'Salvar Alterações';

  document.getElementById('contactType').value = contact.type || 'cliente';
  document.getElementById('contactName').value = contact.name || '';
  document.getElementById('contactPhone').value = contact.phone || '';
  const natEl = document.getElementById('contactNationality');
  if (natEl) natEl.value = contact.nationality || 'brasil';
  document.getElementById('contactNotes').value = contact.notes || '';
  document.getElementById('contactPhotoPreview').src = contact.photo_url || (contact.type === 'cliente' ? '/assets/client1.svg' : '/assets/supplier1.svg');
  document.getElementById('contactPhotoInput').value = '';
  populateContactFreightFields('contact', contact);

  state.selectedContactPhotoBase64 = null;
  state.selectedContactPhotoName = '';

  openModal('modalNewContact');
}

function readContactPhotoFile(file, onLoad) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => onLoad(ev.target.result, file.name);
  reader.readAsDataURL(file);
}

function handleContactPhotoSelected(e) {
  const file = e.target.files[0];
  readContactPhotoFile(file, (dataUrl, fileName) => {
    state.selectedContactPhotoName = fileName;
    state.selectedContactPhotoBase64 = dataUrl;
    document.getElementById('contactPhotoPreview').src = dataUrl;
  });
}

function handleProfileContactPhotoSelected(e) {
  const file = e.target.files[0];
  readContactPhotoFile(file, (dataUrl, fileName) => {
    state.selectedProfileContactPhotoName = fileName;
    state.selectedProfileContactPhotoBase64 = dataUrl;
    document.getElementById('profileContactFormAvatar').src = dataUrl;
  });
}

async function uploadContactAvatarIfNeeded(base64Data, filename, currentUrl) {
  if (!base64Data) return currentUrl;
  const upRes = await fetch('/api/upload', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      data: base64Data,
      filename: filename || 'avatar.png'
    })
  });
  if (upRes.ok) {
    const upData = await upRes.json();
    return upData.url || currentUrl;
  }
  return currentUrl;
}

async function saveContactPayload(editId, payload) {
  const url = editId ? `/api/contacts/${editId}` : '/api/contacts';
  const method = editId ? 'PUT' : 'POST';
  const res = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Erro ao salvar contato.');
  }
  return res.json();
}

async function handleSaveContact(e) {
  e.preventDefault();
  if (!validateFormFields(e.currentTarget || e.target)) return;
  const editId = document.getElementById('contactEditId').value;
  const type = document.getElementById('contactType').value;
  const name = document.getElementById('contactName').value.trim();
  const phone = document.getElementById('contactPhone').value.trim();
  const nationality = document.getElementById('contactNationality')?.value || 'brasil';
  const notes = document.getElementById('contactNotes').value.trim();
  const freightData = readContactFreightFields('contact');
  let photoUrl = document.getElementById('contactCurrentPhoto').value;

  await withFormSubmitLock(document.getElementById('formNewContact'), async () => {
    try {
      photoUrl = await uploadContactAvatarIfNeeded(
        state.selectedContactPhotoBase64,
        state.selectedContactPhotoName,
        photoUrl
      );

      const payload = { type, name, phone, nationality, notes, ...freightData };
      if (photoUrl) payload.photo_url = photoUrl;

      await saveContactPayload(editId, payload);
      showToast(editId ? 'Contato atualizado com sucesso.' : 'Contato cadastrado com sucesso.');
      closeModal('modalNewContact');
      document.getElementById('formNewContact').reset();
      state.selectedContactPhotoBase64 = null;
      state.selectedContactPhotoName = '';
      await Promise.all([loadContacts(), loadOrders(), loadDashboard(), loadModels()]);
    } catch (err) {
      showToast(err.message || 'Erro de conexão.', 'error');
    }
  });
}

async function fetchContactDetails(contactId, silent = false, errorMsg = 'Não foi possível carregar os dados do contato.') {
  try {
    const res = await fetch(`/api/contacts/${contactId}`);
    if (!res.ok) {
      if (!silent) showToast(errorMsg, 'error');
      return null;
    }
    return await res.json();
  } catch (err) {
    if (!silent) showToast('Erro de conexão ao carregar contato.', 'error');
    return null;
  }
}

function buildClientSummaryCardsHtml(profile) {
  const totalDebt = Number(profile.total_debt) || 0;
  return `
    <div class="p-3 rounded-xl bg-white border border-slate-200">
      <div class="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Total Comprado</div>
      <div class="text-sm font-bold text-slate-900 tabular-nums mt-0.5">${formatCurrency(profile.total_spent || 0)}</div>
    </div>
    <div class="p-3 rounded-xl bg-white border ${totalDebt > 0 ? 'border-rose-200 bg-rose-50/30' : 'border-emerald-200 bg-emerald-50/30'}">
      <div class="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Saldo Pendente</div>
      <div class="text-sm font-bold tabular-nums mt-0.5 ${totalDebt > 0 ? 'text-rose-600' : 'text-emerald-600'}">
        ${totalDebt > 0 ? formatCurrency(totalDebt) : 'Em dia'}
      </div>
    </div>
    <div class="p-3 rounded-xl bg-white border border-slate-200">
      <div class="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Pedidos</div>
      <div class="text-sm font-bold text-slate-900 tabular-nums mt-0.5">${profile.total_orders || 0}</div>
    </div>
    <div class="p-3 rounded-xl bg-white border border-slate-200">
      <div class="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Volume Total</div>
      <div class="text-sm font-bold text-slate-900 tabular-nums mt-0.5">${profile.total_boxes || 0} cx · ${profile.total_pairs || 0}p</div>
    </div>
  `;
}

async function openContactProfileModal(contactId, silent = false) {
  const profile = await fetchContactDetails(contactId, silent, 'Não foi possível abrir o perfil do contato.');
  if (!profile) return;
  renderContactProfile(profile);
  if (!silent) openModal('modalContactProfile');
}

async function openClientOrdersModal(contactId) {
  const profile = await fetchContactDetails(contactId, false, 'Não foi possível carregar o histórico de pedidos.');
  if (!profile) return;
  renderClientOrdersModal(profile);
  openModal('modalClientOrders');
}

async function openSupplierModelsModal(contactId) {
  const profile = await fetchContactDetails(contactId, false, 'Não foi possível carregar os modelos vinculados.');
  if (!profile) return;
  renderSupplierModelsModal(profile);
  openModal('modalSupplierModels');
}

function renderContactProfileOrderCard(ord) {
  const paidAmt = Number(ord.paid_amount) || (ord.is_paid === 1 ? Number(ord.total_amount) : 0);
  const totalAmt = Number(ord.total_amount) || 0;
  const remAmt = ord.remaining_amount !== undefined ? Number(ord.remaining_amount) : Math.max(0, totalAmt - paidAmt);
  const isFullPaid = ord.payment_status === 'paid' || (ord.is_paid === 1 && remAmt <= 0);
  const isPartial = ord.payment_status === 'partial' || (!isFullPaid && paidAmt > 0);

  const paymentBadge = isFullPaid
    ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">${ICONS.check}<span>Quitado</span></span>`
    : isPartial
      ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-50 text-amber-800 border border-amber-300">${ICONS.clock}<span>Parcial (${formatCurrency(paidAmt)})</span></span>`
      : `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-rose-50 text-rose-700 border border-rose-200">${ICONS.clock}<span>Pendente</span></span>`;

  const dispatchBadge = ord.is_dispatched === 1
    ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-50 text-blue-700 border border-blue-200">${ICONS.truck}<span>Despachado</span></span>`
    : `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-50 text-amber-700 border border-amber-200">${ICONS.box}<span>A Despachar</span></span>`;

  const itemsList = (ord.items || []).map(it => {
    const pairs = it.total_pairs || ((it.quantity || 1) * (it.pairs_per_grade || 12));
    return `
      <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[11px] border border-slate-200/70">
        <strong class="font-semibold text-slate-900">${escapeHtml(it.model_name)}</strong>
        <span class="text-slate-500">${escapeHtml(it.color)} · ${it.quantity} cx (${pairs}p)</span>
      </span>
    `;
  }).join('');

  return `
    <div onclick="openOrderFromContactProfile(${ord.id})"
      class="group p-3.5 rounded-xl bg-white border border-slate-200 hover:border-slate-900 hover:shadow-xs transition cursor-pointer space-y-2.5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap items-center gap-2">
          <span class="text-xs font-bold text-slate-900">Pedido #${ord.id}</span>
          <span class="text-[11px] font-medium text-slate-600">Despacho: ${formatDate(ord.dispatch_friday)}</span>
          ${ord.order_date ? `<span class="text-[11px] text-slate-400">· Lançado ${formatDate(ord.order_date)}</span>` : ''}
        </div>
        <div class="flex items-center gap-1.5">
          ${dispatchBadge}
          ${paymentBadge}
        </div>
      </div>

      <div class="flex flex-wrap gap-1.5">
        ${itemsList || '<span class="text-xs text-slate-400">Sem itens cadastrados</span>'}
      </div>

      ${ord.notes ? `<div class="text-[11px] text-slate-500 truncate">Obs: ${escapeHtml(ord.notes)}</div>` : ''}

      <div class="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div class="flex flex-wrap items-center gap-3 tabular-nums">
          <span class="text-slate-600 font-medium">${ord.total_boxes || 0} cx (${ord.total_pairs || 0} pares)</span>
          <span class="text-slate-900 font-bold">Total: ${formatCurrency(totalAmt)}</span>
          ${remAmt > 0 ? `<span class="text-rose-600 font-semibold">Restante: ${formatCurrency(remAmt)}</span>` : ''}
        </div>
        <span class="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 group-hover:text-slate-900 transition">
          <span>Ver descrição</span>
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
        </span>
      </div>
    </div>
  `;
}

function renderContactProfile(profile) {
  const isClient = profile.type === 'cliente';
  const isTransporter = profile.type === 'transportadora';
  const typeMeta = CONTACT_TYPES_META[profile.type] || CONTACT_TYPES_META.cliente;
  const defaultAvatar = isClient ? '/assets/client1.svg' : '/assets/supplier1.svg';
  const avatarUrl = profile.photo_url || defaultAvatar;
  const natMeta = getContactNationalityMeta(profile.nationality);

  document.getElementById('profileContactId').value = profile.id;
  document.getElementById('profileContactCurrentPhoto').value = profile.photo_url || '';
  document.getElementById('profileContactAvatar').src = avatarUrl;
  document.getElementById('profileContactFormAvatar').src = avatarUrl;
  document.getElementById('profileContactTitle').textContent = profile.name || 'Perfil';
  document.getElementById('profileContactPhoneSubtitle').textContent = isTransporter
    ? `${profile.phone || 'Sem telefone'} · Destino: ${profile.freight_rules?.destination || 'Barracão'}`
    : `${profile.phone || 'Sem telefone'} · ${natMeta.label}`;

  const typeBadge = document.getElementById('profileContactTypeBadge');
  typeBadge.textContent = typeMeta.label;
  typeBadge.className = `px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase tracking-wide shrink-0 ${typeMeta.badgeClass}`;

  const natBadge = document.getElementById('profileContactNationalityBadge');
  if (isTransporter) {
    natBadge.classList.add('hidden');
  } else {
    natBadge.classList.remove('hidden');
    natBadge.textContent = `${natMeta.code} · ${natMeta.label}`;
    natBadge.className = `px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase tracking-wide shrink-0 border ${natMeta.badgeClass}`;
  }

  const waBtn = document.getElementById('profileContactWaBtn');
  if (profile.phone) {
    waBtn.href = getWhatsAppUrl(profile.phone);
    waBtn.classList.remove('hidden');
  } else {
    waBtn.classList.add('hidden');
  }

  document.getElementById('profileContactName').value = profile.name || '';
  document.getElementById('profileContactType').value = profile.type || 'cliente';
  document.getElementById('profileContactNationality').value = profile.nationality || 'brasil';
  document.getElementById('profileContactPhone').value = profile.phone || '';
  document.getElementById('profileContactNotes').value = profile.notes || '';
  document.getElementById('profileContactPhotoInput').value = '';
  populateContactFreightFields('profileContact', profile);
  state.selectedProfileContactPhotoBase64 = null;
  state.selectedProfileContactPhotoName = '';

  const statsGrid = document.getElementById('profileContactStatsGrid');
  if (!statsGrid) return;

  if (isClient) {
    statsGrid.innerHTML = buildClientSummaryCardsHtml(profile);
  } else if (isTransporter) {
    const freightInfo = formatFreightSummaryLine(profile);
    const rules = freightInfo.rules;
    statsGrid.innerHTML = `
      <div class="p-3 rounded-xl bg-white border border-slate-200 col-span-2">
        <div class="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Valor Padrão / Par</div>
        <div class="text-sm font-bold text-slate-900 tabular-nums mt-0.5">${formatCurrency(freightInfo.baseRate)}</div>
      </div>
      <div class="p-3 rounded-xl bg-white border border-slate-200 col-span-2">
        <div class="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Destino</div>
        <div class="text-sm font-bold text-slate-900 mt-0.5">${escapeHtml(rules.destination || 'Barracão')}</div>
      </div>
    `;
  } else {
    const supplied = profile.supplied_models || [];
    statsGrid.innerHTML = `
      <div class="p-3 rounded-xl bg-white border border-slate-200 col-span-2">
        <div class="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Modelos Vinculados</div>
        <div class="text-sm font-bold text-slate-900 tabular-nums mt-0.5">${supplied.length}</div>
      </div>
      <div class="p-3 rounded-xl bg-white border border-slate-200 col-span-2">
        <div class="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Nacionalidade</div>
        <div class="text-sm font-bold text-slate-900 mt-0.5">${escapeHtml(natMeta.label)}</div>
      </div>
    `;
  }
}

function renderClientOrdersModal(profile) {
  const natMeta = getContactNationalityMeta(profile.nationality);
  document.getElementById('clientOrdersAvatar').src = profile.photo_url || '/assets/client1.svg';
  document.getElementById('clientOrdersTitle').textContent = `${profile.name || 'Cliente'} — Histórico de Pedidos`;

  const natBadge = document.getElementById('clientOrdersNationalityBadge');
  natBadge.textContent = `${natMeta.code} · ${natMeta.label}`;
  natBadge.className = `px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase tracking-wide shrink-0 border ${natMeta.badgeClass}`;

  const orders = profile.orders || [];
  document.getElementById('clientOrdersModalCount').textContent = `${orders.length} ${orders.length === 1 ? 'pedido' : 'pedidos'}`;
  document.getElementById('clientOrdersStatsGrid').innerHTML = buildClientSummaryCardsHtml(profile);

  const listEl = document.getElementById('clientOrdersModalList');
  if (orders.length === 0) {
    listEl.innerHTML = `
      <div class="p-8 rounded-xl bg-slate-50 border border-dashed border-slate-300 text-center text-xs text-slate-500">
        Este cliente ainda não possui pedidos registrados.
      </div>
    `;
  } else {
    listEl.innerHTML = orders.map(renderContactProfileOrderCard).join('');
  }
}

function renderSupplierModelsModal(profile) {
  document.getElementById('supplierModelsAvatar').src = profile.photo_url || '/assets/supplier1.svg';
  document.getElementById('supplierModelsTitle').textContent = `${profile.name || 'Fornecedor'} — Modelos Vinculados`;

  const supplied = profile.supplied_models || [];
  document.getElementById('supplierModelsModalCount').textContent = `${supplied.length} ${supplied.length === 1 ? 'modelo' : 'modelos'}`;

  const listEl = document.getElementById('supplierModelsModalList');
  if (supplied.length === 0) {
    listEl.innerHTML = `
      <div class="p-8 rounded-xl bg-slate-50 border border-dashed border-slate-300 text-center text-xs text-slate-500">
        Nenhum modelo vinculado a este fornecedor.
      </div>
    `;
    return;
  }

  listEl.innerHTML = supplied.map(m => {
    const catMeta = MODEL_CATEGORIES[m.model_category || ''];
    const catBadge = catMeta
      ? `<span class="px-1.5 py-0.5 rounded text-[10px] font-semibold border ${catMeta.badgeClass}">${escapeHtml(catMeta.label)}</span>`
      : '';
    return `
      <div onclick="openModelFromSupplierModal(${m.model_id})"
        class="group p-3.5 rounded-xl bg-white border border-slate-200 hover:border-slate-900 hover:shadow-xs transition cursor-pointer flex items-center justify-between gap-3">
        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="text-xs font-bold text-slate-900 truncate">${escapeHtml(m.model_name)}</span>
            ${catBadge}
          </div>
          <div class="text-[11px] text-slate-500 mt-0.5">${escapeHtml(m.model_brand || 'Sem marca')}${m.notes ? ` · ${escapeHtml(m.notes)}` : ''}</div>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <span class="text-xs font-bold text-slate-900 tabular-nums">${formatCurrency(m.cost_price || 0)}/par</span>
          <span class="inline-flex items-center gap-0.5 text-[11px] font-semibold text-slate-500 group-hover:text-slate-900 transition">
            <span>Abrir</span>
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
          </span>
        </div>
      </div>
    `;
  }).join('');
}

async function handleSaveContactProfile(e) {
  e.preventDefault();
  if (!validateFormFields(e.currentTarget || e.target)) return;
  const contactId = document.getElementById('profileContactId').value;
  if (!contactId) return;

  const type = document.getElementById('profileContactType').value;
  const name = document.getElementById('profileContactName').value.trim();
  const phone = document.getElementById('profileContactPhone').value.trim();
  const nationality = document.getElementById('profileContactNationality').value || 'brasil';
  const notes = document.getElementById('profileContactNotes').value.trim();
  const freightData = readContactFreightFields('profileContact');
  let photoUrl = document.getElementById('profileContactCurrentPhoto').value;

  await withFormSubmitLock(document.getElementById('formContactProfile'), async () => {
    try {
      photoUrl = await uploadContactAvatarIfNeeded(
        state.selectedProfileContactPhotoBase64,
        state.selectedProfileContactPhotoName,
        photoUrl
      );

      const payload = { type, name, phone, nationality, notes, ...freightData };
      if (photoUrl) payload.photo_url = photoUrl;

      await saveContactPayload(contactId, payload);
      showToast('Perfil atualizado com sucesso.');
      state.selectedProfileContactPhotoBase64 = null;
      state.selectedProfileContactPhotoName = '';

      await Promise.all([
        loadContacts(),
        loadOrders(),
        loadDashboard(),
        loadModels(),
        openContactProfileModal(contactId, true)
      ]);
    } catch (err) {
      showToast(err.message || 'Erro ao salvar perfil.', 'error');
    }
  });
}

async function deleteContact(id) {
  const ok = await openConfirmModal({
    title: 'Excluir contato',
    message: 'Deseja realmente excluir este contato?',
    confirmText: 'Excluir Contato',
    danger: true
  });
  if (!ok) return;
  try {
    const res = await fetch(`/api/contacts/${id}`, { method: 'DELETE' });
    if (res.ok) {
      showToast('Contato excluído.');
      await loadContacts();
      await loadDashboard();
    } else {
      const err = await res.json();
      showToast(err.error || 'Erro ao excluir contato.', 'error');
    }
  } catch (err) {
    showToast('Erro ao excluir contato.', 'error');
  }
}

// ========================================================
// 4.1 IMPORTAÇÃO DE CONTATOS (.VCF / .CSV / .TXT)
// ========================================================
function normalizePhoneKey(phone) {
  let digits = cleanPhone(phone);
  if (digits.startsWith('55') && digits.length >= 12) {
    digits = digits.slice(2);
  }
  return digits;
}

function decodeQuotedPrintableUtf8(str) {
  const cleaned = String(str || '').replace(/=\r?\n/g, '');
  const bytes = [];
  for (let i = 0; i < cleaned.length; i++) {
    if (cleaned[i] === '=' && /^[0-9A-Fa-f]{2}$/.test(cleaned.slice(i + 1, i + 3))) {
      bytes.push(parseInt(cleaned.slice(i + 1, i + 3), 16));
      i += 2;
    } else {
      const code = cleaned.charCodeAt(i);
      if (code < 128) {
        bytes.push(code);
      } else {
        const encoded = new TextEncoder().encode(cleaned[i]);
        for (const b of encoded) bytes.push(b);
      }
    }
  }
  try {
    return new TextDecoder('utf-8').decode(new Uint8Array(bytes));
  } catch (_) {
    return cleaned;
  }
}

function unescapeVcfValue(val) {
  return String(val || '')
    .replace(/\\n/gi, ' ')
    .replace(/\\,/g, ',')
    .replace(/\\;/g, ';')
    .replace(/\\\\/g, '\\')
    .trim();
}

function parseVcfContacts(text) {
  // Join quoted-printable soft breaks and standard folded continuation lines
  const normalized = String(text || '')
    .replace(/^\uFEFF/, '')
    .replace(/=\r?\n/g, '')
    .replace(/\r?\n[ \t]/g, '');

  const blocks = normalized.split(/BEGIN:VCARD/i).slice(1);
  const results = [];

  for (const rawBlock of blocks) {
    const endIdx = rawBlock.search(/END:VCARD/i);
    const block = endIdx >= 0 ? rawBlock.slice(0, endIdx) : rawBlock;
    const lines = block.split(/\r?\n/);

    let fn = '';
    let nName = '';
    let org = '';
    let note = '';
    const phones = [];

    for (const line of lines) {
      if (!line.trim()) continue;
      const colonIdx = line.indexOf(':');
      if (colonIdx === -1) continue;

      const left = line.slice(0, colonIdx);
      let value = line.slice(colonIdx + 1);
      const parts = left.split(';');
      // Strip vCard group prefix like item1.TEL
      const rawKey = parts[0].includes('.') ? parts[0].split('.').pop() : parts[0];
      const key = rawKey.trim().toUpperCase();
      const paramsUpper = parts.slice(1).join(';').toUpperCase();

      if (paramsUpper.includes('QUOTED-PRINTABLE')) {
        value = decodeQuotedPrintableUtf8(value);
      } else {
        value = unescapeVcfValue(value);
      }

      if (key === 'FN' && value) {
        fn = value.trim();
      } else if (key === 'N' && value && !nName) {
        const nParts = value.split(';').map(p => p.trim()).filter(Boolean);
        // vCard N order: Family;Given;Additional;Prefix;Suffix
        const rawParts = value.split(';');
        const family = (rawParts[0] || '').trim();
        const given = (rawParts[1] || '').trim();
        const middle = (rawParts[2] || '').trim();
        nName = [given, middle, family].filter(Boolean).join(' ') || nParts.join(' ');
      } else if (key === 'ORG' && value && !org) {
        org = value.replace(/;+/g, ' ').trim();
      } else if (key === 'NOTE' && value) {
        note = note ? `${note} | ${value}` : value;
      } else if (key === 'TEL' && value) {
        const cleaned = value.replace(/^tel:/i, '').trim();
        if (cleaned) {
          const priority = /CELL|MOBILE|WHATSAPP|PREF/i.test(paramsUpper) ? 0 : 1;
          phones.push({ phone: cleaned, priority });
        }
      }
    }

    phones.sort((a, b) => a.priority - b.priority);
    const chosenPhone = phones.length > 0 ? phones[0].phone : '';
    const name = (fn || nName || org || '').trim();
    const notesParts = [];
    if (org && org.toLowerCase() !== name.toLowerCase()) notesParts.push(org);
    if (note) notesParts.push(note);

    if (name || chosenPhone) {
      results.push({
        name: name || chosenPhone,
        phone: chosenPhone,
        notes: notesParts.join(' - '),
        explicitType: ''
      });
    }
  }

  return results;
}

function parseCsvLine(line, delimiter) {
  const fields = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"') {
        if (line[i + 1] === '"') {
          current += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        current += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === delimiter) {
        fields.push(current.trim());
        current = '';
      } else {
        current += ch;
      }
    }
  }
  fields.push(current.trim());
  return fields;
}

function normalizeHeaderName(h) {
  return String(h || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function parseCsvContacts(text) {
  const cleanText = String(text || '').replace(/^\uFEFF/, '');
  const lines = cleanText.split(/\r?\n/).filter(l => l.trim().length > 0);
  if (lines.length === 0) return [];

  // Detect delimiter from first line
  const firstLine = lines[0];
  const semicolons = (firstLine.match(/;/g) || []).length;
  const commas = (firstLine.match(/,/g) || []).length;
  const tabs = (firstLine.match(/\t/g) || []).length;
  let delimiter = ',';
  if (tabs > commas && tabs > semicolons) delimiter = '\t';
  else if (semicolons >= commas && semicolons > 0) delimiter = ';';

  const rows = lines.map(l => parseCsvLine(l, delimiter));
  const headerNorm = rows[0].map(normalizeHeaderName);
  const firstRowHasPhoneNumber = rows[0].some(cell => cleanPhone(cell).length >= 8);

  const hasHeader = !firstRowHasPhoneNumber && headerNorm.some(h =>
    /^(nome|name|first name|given name|contato|loja|telefone|phone|celular|whatsapp|fone|tel|tipo|type|categoria|observa|notas|notes|organization)/.test(h)
  );

  const results = [];

  if (hasHeader) {
    const findIdx = (patterns) => headerNorm.findIndex(h => patterns.some(p => p.test(h)));

    const nameIdx = findIdx([/^nome$/, /^name$/, /^nome completo$/, /^full name$/, /^contato$/, /^loja$/, /^cliente$/]);
    const firstNameIdx = findIdx([/^first name$/, /^given name$/, /^primeiro nome$/]);
    const middleNameIdx = findIdx([/^middle name$/, /^additional name$/]);
    const lastNameIdx = findIdx([/^last name$/, /^family name$/, /^sobrenome$/]);
    const orgIdx = findIdx([/^organization/, /^empresa$/, /^company$/]);
    const phoneIdx = findIdx([/^telefone/, /^phone 1 - value$/, /^phone/, /^whatsapp/, /^celular/, /^mobile/, /^fone/, /^tel$/]);
    const typeIdx = findIdx([/^tipo$/, /^type$/, /^categoria$/, /^colecao$/, /^grupo$/, /^group membership$/]);
    const notesIdx = findIdx([/^observa/, /^notas$/, /^notes$/, /^obs$/, /^endereco$/]);

    for (let i = 1; i < rows.length; i++) {
      const cols = rows[i];
      if (!cols || cols.every(c => !c)) continue;

      let name = nameIdx >= 0 ? (cols[nameIdx] || '') : '';
      if (!name && (firstNameIdx >= 0 || lastNameIdx >= 0)) {
        name = [
          firstNameIdx >= 0 ? cols[firstNameIdx] : '',
          middleNameIdx >= 0 ? cols[middleNameIdx] : '',
          lastNameIdx >= 0 ? cols[lastNameIdx] : ''
        ].filter(Boolean).join(' ');
      }
      if (!name && orgIdx >= 0) {
        name = cols[orgIdx] || '';
      }

      let phone = phoneIdx >= 0 ? (cols[phoneIdx] || '') : '';
      if (phone.includes(':::')) {
        phone = phone.split(':::')[0].trim();
      }
      // Fallback: search phone in other columns if Google Contacts Phone 1 was empty
      if (!phone) {
        for (let cIdx = 0; cIdx < cols.length; cIdx++) {
          if (headerNorm[cIdx] && headerNorm[cIdx].includes('phone') && headerNorm[cIdx].includes('value') && cols[cIdx]) {
            phone = cols[cIdx].split(':::')[0].trim();
            break;
          }
        }
      }

      const explicitType = typeIdx >= 0 ? (cols[typeIdx] || '') : '';
      const notes = notesIdx >= 0 ? (cols[notesIdx] || '') : '';

      name = name.trim();
      phone = phone.trim();
      if (name || phone) {
        results.push({
          name: name || phone,
          phone,
          notes: notes.trim(),
          explicitType: explicitType.trim()
        });
      }
    }
  } else {
    // Headerless CSV fallback: Col 0 = Name, Col 1 = Phone, Col 2 = Type/Notes, Col 3 = Notes
    for (const cols of rows) {
      if (!cols || cols.every(c => !c)) continue;
      const name = (cols[0] || '').trim();
      const phone = (cols[1] || '').trim();
      const col2 = (cols[2] || '').trim();
      const col3 = (cols[3] || '').trim();

      const col2IsType = /^(cliente|fornecedor|client|supplier|forn|cli)/i.test(col2);
      const explicitType = col2IsType ? col2 : '';
      const notes = col2IsType ? col3 : [col2, col3].filter(Boolean).join(' - ');

      if (name || phone) {
        results.push({
          name: name || phone,
          phone,
          notes,
          explicitType
        });
      }
    }
  }

  return results;
}

function parseTxtContacts(text) {
  const cleanText = String(text || '').replace(/^\uFEFF/, '');
  const lines = cleanText.split(/\r?\n/);
  const results = [];

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#') || line.startsWith('//')) continue;

    // Check explicit delimiter (;, tab, |, or " - ")
    let parts = null;
    if (line.includes(';')) parts = line.split(';').map(p => p.trim());
    else if (line.includes('\t')) parts = line.split('\t').map(p => p.trim());
    else if (line.includes('|')) parts = line.split('|').map(p => p.trim());
    else if (line.includes(' - ')) parts = line.split(' - ').map(p => p.trim());

    if (parts && parts.length >= 2) {
      const name = parts[0];
      const phone = parts[1];
      const rest = parts.slice(2).join(' - ').trim();
      const restIsType = /^(cliente|fornecedor|forn|cli)/i.test(rest);
      results.push({
        name: name || phone,
        phone,
        notes: restIsType ? '' : rest,
        explicitType: restIsType ? rest : ''
      });
      continue;
    }

    // Fallback: extract phone pattern anywhere in the line
    const phoneMatch = line.match(/(\+?\(?\d[\d\s().-]{7,}\d)/);
    if (phoneMatch) {
      const phone = phoneMatch[1].trim();
      const name = line.replace(phoneMatch[1], '').replace(/[-:,;]+$/g, '').replace(/^[-:,;]+/g, '').trim();
      results.push({
        name: name || phone,
        phone,
        notes: '',
        explicitType: ''
      });
    } else {
      results.push({
        name: line,
        phone: '',
        notes: '',
        explicitType: ''
      });
    }
  }

  return results;
}

function detectImportContactType(name, notes, explicitType) {
  const explicitNorm = normalizeHeaderName(explicitType);
  if (/forn|supplier|fabric|distrib/.test(explicitNorm)) {
    return { type: 'fornecedor', autoSuggestedSupplier: true };
  }
  if (/cli|customer|comprador/.test(explicitNorm)) {
    return { type: 'cliente', autoSuggestedSupplier: false };
  }

  const combined = normalizeHeaderName(`${name} ${notes}`);
  if (/\b(fornecedor|forn|fabrica|distribuidora|atacado|atacadista|industria|representante)\b/.test(combined)) {
    return { type: 'fornecedor', autoSuggestedSupplier: true };
  }

  const fallbackType = state.contactFilterType === 'fornecedor' ? 'fornecedor' : 'cliente';
  return { type: fallbackType, autoSuggestedSupplier: false };
}

function openImportContactsModal() {
  resetImportContactsStep();
  bindImportContactsDropzone();
  openModal('modalImportContacts');
}

function resetImportContactsStep() {
  state.importContactsDraft = [];
  state.importFileName = '';
  const fileInput = document.getElementById('contactImportFileInput');
  if (fileInput) fileInput.value = '';
  const searchInput = document.getElementById('importSearchInput');
  if (searchInput) searchInput.value = '';
  const hideDup = document.getElementById('importHideDuplicates');
  if (hideDup) hideDup.checked = false;

  document.getElementById('importUploadStep').classList.remove('hidden');
  document.getElementById('importPreviewStep').classList.add('hidden');
  document.getElementById('importSelectionSummary').textContent = 'Selecione um arquivo para iniciar a importação.';
  document.getElementById('btnConfirmImportContacts').disabled = true;
}

function bindImportContactsDropzone() {
  if (state.importDropzoneBound) return;
  const dropzone = document.getElementById('importContactsDropzone');
  if (!dropzone) return;

  ['dragenter', 'dragover'].forEach(evtName => {
    dropzone.addEventListener(evtName, (e) => {
      e.preventDefault();
      e.stopPropagation();
      dropzone.classList.add('border-slate-900', 'bg-slate-100');
    });
  });

  ['dragleave', 'drop'].forEach(evtName => {
    dropzone.addEventListener(evtName, (e) => {
      e.preventDefault();
      e.stopPropagation();
      dropzone.classList.remove('border-slate-900', 'bg-slate-100');
    });
  });

  dropzone.addEventListener('drop', (e) => {
    const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) processImportContactFile(file);
  });

  state.importDropzoneBound = true;
}

function handleImportFileSelected(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  processImportContactFile(file);
}

function readFileTextWithEncodingFallback(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const buffer = ev.target.result;
        const utf8Text = new TextDecoder('utf-8').decode(buffer);
        // If UTF-8 produced replacement chars (common in Windows Excel ISO-8859-1 CSVs), decode as windows-1252
        if (utf8Text.includes('\uFFFD')) {
          resolve(new TextDecoder('windows-1252').decode(buffer));
        } else {
          resolve(utf8Text);
        }
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = () => reject(new Error('Falha ao ler o arquivo'));
    reader.readAsArrayBuffer(file);
  });
}

async function processImportContactFile(file) {
  try {
    const text = await readFileTextWithEncodingFallback(file);
    const ext = (file.name.split('.').pop() || '').toLowerCase();

    let parsed = [];
    if (ext === 'vcf' || /BEGIN:VCARD/i.test(text)) {
      parsed = parseVcfContacts(text);
    } else if (ext === 'csv') {
      parsed = parseCsvContacts(text);
    } else if (ext === 'txt') {
      parsed = parseTxtContacts(text);
    } else {
      showToast('Formato não suportado. Use arquivos .vcf, .csv ou .txt.', 'error');
      return;
    }

    if (!parsed || parsed.length === 0) {
      showToast('Nenhum contato válido encontrado neste arquivo.', 'error');
      return;
    }

    // Build lookup sets from existing DB contacts to prevent duplicates
    const existingPhones = new Set();
    const existingNames = new Set();
    for (const c of state.contacts) {
      const pKey = normalizePhoneKey(c.phone);
      if (pKey.length >= 8) existingPhones.add(pKey);
      if (c.name) existingNames.add(c.name.trim().toLowerCase());
    }

    const seenInFilePhones = new Set();
    const draft = parsed.map((item, idx) => {
      const pKey = normalizePhoneKey(item.phone);
      const nameKey = (item.name || '').trim().toLowerCase();
      const matchesDb = (pKey.length >= 8 && existingPhones.has(pKey)) ||
        (pKey.length < 8 && nameKey && existingNames.has(nameKey));
      const matchesFile = pKey.length >= 8 && seenInFilePhones.has(pKey);
      if (pKey.length >= 8) seenInFilePhones.add(pKey);

      const isDuplicate = matchesDb || matchesFile;
      const detected = detectImportContactType(item.name, item.notes, item.explicitType);

      return {
        idx,
        selected: !isDuplicate,
        name: item.name || '',
        phone: item.phone || '',
        notes: item.notes || '',
        type: detected.type,
        isDuplicate,
        duplicateReason: matchesDb ? 'Já cadastrado' : (matchesFile ? 'Repetido no arquivo' : '')
      };
    });

    state.importContactsDraft = draft;
    state.importFileName = file.name;

    const dupCount = draft.filter(d => d.isDuplicate).length;
    document.getElementById('importFileNameBadge').textContent = file.name;
    document.getElementById('importParsedStats').textContent = dupCount > 0
      ? `${draft.length} lido(s) • ${dupCount} já cadastrado(s)`
      : `${draft.length} contato(s) lido(s)`;

    document.getElementById('importUploadStep').classList.add('hidden');
    document.getElementById('importPreviewStep').classList.remove('hidden');

    renderImportPreview();
  } catch (err) {
    console.error('Import parse error:', err);
    showToast('Erro ao ler o arquivo de contatos.', 'error');
  }
}

function getVisibleImportRows() {
  const q = (document.getElementById('importSearchInput')?.value || '').toLowerCase().trim();
  const hideDuplicates = document.getElementById('importHideDuplicates')?.checked || false;

  return state.importContactsDraft.filter(row => {
    if (hideDuplicates && row.isDuplicate) return false;
    if (!q) return true;
    return (row.name && row.name.toLowerCase().includes(q)) ||
      (row.phone && row.phone.toLowerCase().includes(q)) ||
      (row.notes && row.notes.toLowerCase().includes(q));
  });
}

function updateImportSelectionSummary() {
  const selected = state.importContactsDraft.filter(r => r.selected && r.name.trim());
  const clientsCount = selected.filter(r => r.type === 'cliente').length;
  const suppliersCount = selected.filter(r => r.type === 'fornecedor').length;

  const summaryEl = document.getElementById('importSelectionSummary');
  const btnEl = document.getElementById('btnConfirmImportContacts');

  if (selected.length === 0) {
    summaryEl.textContent = 'Nenhum contato selecionado para importação.';
    btnEl.disabled = true;
    btnEl.textContent = 'Importar Selecionados';
  } else {
    summaryEl.textContent = `${selected.length} selecionado(s): ${clientsCount} cliente(s) e ${suppliersCount} fornecedor(es).`;
    btnEl.disabled = false;
    btnEl.textContent = `Importar ${selected.length} Contato(s)`;
  }
}

function renderImportPreview() {
  const tbody = document.getElementById('importContactsTbody');
  const emptyMsg = document.getElementById('importEmptyFilterMsg');
  const visibleRows = getVisibleImportRows();

  if (visibleRows.length === 0) {
    tbody.innerHTML = '';
    emptyMsg.classList.remove('hidden');
    updateImportSelectionSummary();
    return;
  }

  emptyMsg.classList.add('hidden');
  tbody.innerHTML = visibleRows.map(row => {
    const isClient = row.type === 'cliente';
    const rowBg = row.selected ? 'bg-white' : 'bg-slate-50/60 opacity-75';

    return `
      <tr class="${rowBg} hover:bg-slate-50 transition">
        <td class="py-2.5 px-3 text-center align-middle">
          <input type="checkbox" ${row.selected ? 'checked' : ''}
            aria-label="Incluir ${escapeHtml(row.name)}"
            onchange="toggleImportRow(${row.idx}, this.checked)"
            class="w-4 h-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900 cursor-pointer">
        </td>
        <td class="py-2 px-3 align-middle">
          <input type="text" value="${escapeHtml(row.name)}"
            aria-label="Nome do contato"
            oninput="updateImportRowField(${row.idx}, 'name', this.value)"
            class="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900">
          ${row.notes ? `<p class="text-[11px] text-slate-500 mt-1 truncate max-w-[260px]" data-tooltip="${escapeHtml(row.notes)}">${escapeHtml(row.notes)}</p>` : ''}
        </td>
        <td class="py-2 px-3 align-middle">
          <input type="text" value="${escapeHtml(row.phone)}"
            aria-label="Telefone do contato"
            placeholder="Sem telefone"
            oninput="updateImportRowField(${row.idx}, 'phone', this.value)"
            class="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900">
        </td>
        <td class="py-2 px-3 align-middle">
          <div class="inline-flex items-center p-0.5 rounded-lg bg-slate-100 border border-slate-200">
            <button type="button" onclick="setImportRowType(${row.idx}, 'cliente')"
              class="px-2.5 py-1 rounded-md text-[11px] font-semibold transition ${isClient ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'}">
              Cliente
            </button>
            <button type="button" onclick="setImportRowType(${row.idx}, 'fornecedor')"
              class="px-2.5 py-1 rounded-md text-[11px] font-semibold transition ${!isClient ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'}">
              Fornecedor
            </button>
          </div>
        </td>
        <td class="py-2 px-3 align-middle">
          ${row.isDuplicate
            ? `<span class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-200" data-tooltip="${escapeHtml(row.duplicateReason)}">${escapeHtml(row.duplicateReason)}</span>`
            : `<span class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80">Novo</span>`
          }
        </td>
      </tr>
    `;
  }).join('');

  updateImportSelectionSummary();
}

function toggleImportRow(idx, checked) {
  const row = state.importContactsDraft.find(r => r.idx === idx);
  if (!row) return;
  row.selected = Boolean(checked);
  renderImportPreview();
}

function setImportRowType(idx, type) {
  const row = state.importContactsDraft.find(r => r.idx === idx);
  if (!row) return;
  row.type = type === 'fornecedor' ? 'fornecedor' : 'cliente';
  renderImportPreview();
}

function updateImportRowField(idx, field, value) {
  const row = state.importContactsDraft.find(r => r.idx === idx);
  if (!row) return;
  row[field] = value;
  if (field === 'name') {
    updateImportSelectionSummary();
  }
}

function selectVisibleImportRows(checked) {
  const visible = getVisibleImportRows();
  for (const row of visible) {
    row.selected = Boolean(checked);
  }
  renderImportPreview();
}

function bulkSetSelectedImportType(type) {
  const targetType = type === 'fornecedor' ? 'fornecedor' : 'cliente';
  let changed = 0;
  for (const row of state.importContactsDraft) {
    if (row.selected) {
      row.type = targetType;
      changed++;
    }
  }
  if (changed === 0) {
    showToast('Marque pelo menos um contato primeiro.', 'error');
    return;
  }
  renderImportPreview();
}

async function handleConfirmImportContacts() {
  const toImport = state.importContactsDraft
    .filter(r => r.selected && r.name.trim())
    .map(r => ({
      type: r.type === 'fornecedor' ? 'fornecedor' : 'cliente',
      name: r.name.trim(),
      phone: (r.phone || '').trim(),
      notes: (r.notes || '').trim()
    }));

  if (toImport.length === 0) {
    showToast('Selecione pelo menos um contato com nome válido.', 'error');
    return;
  }

  const btn = document.getElementById('btnConfirmImportContacts');
  btn.disabled = true;
  btn.textContent = 'Importando...';

  try {
    const res = await fetch('/api/contacts/bulk', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contacts: toImport })
    });

    const data = await res.json();
    if (!res.ok) {
      showToast(data.error || 'Erro ao importar contatos.', 'error');
      updateImportSelectionSummary();
      return;
    }

    closeModal('modalImportContacts');
    await loadContacts();
    await loadOrders();
    await loadDashboard();
    await loadModels();

    const parts = [];
    if (data.clientsCount > 0) parts.push(`${data.clientsCount} cliente(s)`);
    if (data.suppliersCount > 0) parts.push(`${data.suppliersCount} fornecedor(es)`);
    showToast(`Importação concluída: ${data.importedCount} contato(s) (${parts.join(' e ')}).`);
  } catch (err) {
    console.error('Bulk import error:', err);
    showToast('Erro de conexão ao importar contatos.', 'error');
    updateImportSelectionSummary();
  }
}

function downloadContactsCsvTemplate() {
  const csvContent = '\uFEFF' + [
    'Nome;Telefone;Tipo;Observacoes',
    'Loja do Lucas;(11) 98765-4321;cliente;Entrega as sextas',
    'Fabrica Nova Franca;(16) 99123-4567;fornecedor;Lote minimo 12 pares'
  ].join('\r\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'modelo_contatos_sneakerflow.csv';
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

// ========================================================
// 5. LIST GENERATOR (CLEAN WHATSAPP-READY FORMAT)
// ========================================================
let generatorItems = [];
let currentOrderCustomerPhone = '';
let currentOrderCustomerName = '';
let currentGeneratorOrderId = null;

function initGenerator() {
  generatorItems = [];

  const freightChk = document.getElementById('genFreightEnabled');
  if (freightChk) freightChk.checked = false;
  populateGeneratorFreightCarriers();
  onGenFreightToggle();
  renderGeneratorManualRows();
  updateGeneratorPreview();
}

function openTransportersTab() {
  switchTab('tab-contacts');
  filterContactsType('transportadora');
}

function populateGeneratorFreightCarriers() {
  const sel = document.getElementById('genFreightCarrierSelect');
  if (!sel) return;
  const prevVal = sel.value;
  const carriers = (state.contacts || []).filter(c => c.type === 'transportadora');

  sel.innerHTML = `<option value="">Selecione uma transportadora...</option>` +
    carriers.map(c => {
      const rate = Number(c.freight_rate_pair) || 0;
      const rateLabel = rate > 0 ? ` (${formatCurrency(rate)}/par)` : ' (defina o valor/par)';
      return `<option value="${c.id}">${escapeHtml(c.name)}${rateLabel}</option>`;
    }).join('') +
    `<option value="custom">+ Digitar manualmente</option>`;

  if (prevVal && (prevVal === 'custom' || carriers.some(c => String(c.id) === String(prevVal)))) {
    sel.value = prevVal;
    if (prevVal !== 'custom') {
      const selected = carriers.find(c => String(c.id) === String(prevVal));
      if (selected) applyCarrierToGeneratorFields(selected, false);
    }
  }
}

function applyCarrierToGeneratorFields(carrier, triggerPreview = true) {
  if (!carrier) return;
  const nameEl = document.getElementById('genFreightCarrierName');
  const destEl = document.getElementById('genFreightDestination');
  const rateEl = document.getElementById('genFreightRatePair');
  if (nameEl) nameEl.value = carrier.name || '';
  if (destEl) destEl.value = (carrier.freight_rules && carrier.freight_rules.destination) || 'Barracão';
  if (rateEl) rateEl.value = Number(carrier.freight_rate_pair) > 0 ? Number(carrier.freight_rate_pair).toFixed(2) : '';
  if (triggerPreview) updateGeneratorPreview();
}

function onGenFreightToggle() {
  const enabled = Boolean(document.getElementById('genFreightEnabled')?.checked);
  const bodyEl = document.getElementById('genFreightBody');
  const badgeEl = document.getElementById('genFreightStatusBadge');
  if (bodyEl) bodyEl.classList.toggle('hidden', !enabled);
  if (badgeEl) {
    badgeEl.textContent = enabled ? 'Ativo' : 'Desativado';
    badgeEl.className = enabled
      ? 'px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase tracking-wide bg-emerald-50 text-emerald-700 border border-emerald-200'
      : 'px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase tracking-wide bg-slate-200/80 text-slate-600';
  }

  if (enabled) {
    const sel = document.getElementById('genFreightCarrierSelect');
    const carriers = (state.contacts || []).filter(c => c.type === 'transportadora');
    if (sel && !sel.value && carriers.length > 0) {
      sel.value = String(carriers[0].id);
      applyCarrierToGeneratorFields(carriers[0], false);
    }
    const destEl = document.getElementById('genFreightDestination');
    if (destEl && !destEl.value.trim()) destEl.value = 'Barracão';
  }
  updateGeneratorPreview();
}

function onGenFreightCarrierChange() {
  const sel = document.getElementById('genFreightCarrierSelect');
  if (!sel) return;
  const val = sel.value;
  if (!val || val === 'custom') {
    if (val === 'custom') {
      const nameEl = document.getElementById('genFreightCarrierName');
      if (nameEl) nameEl.focus();
    }
    updateGeneratorPreview();
    return;
  }
  const carrier = (state.contacts || []).find(c => c.type === 'transportadora' && String(c.id) === String(val));
  if (carrier) {
    applyCarrierToGeneratorFields(carrier, true);
  }
}

function onGenFreightManualRateInput() {
  updateGeneratorPreview();
}

function resolveGeneratorItemCategory(item) {
  if (item && item.category) return item.category;
  const match = (state.models || []).find(m =>
    (item.model_id && Number(m.id) === Number(item.model_id)) ||
    normalizeSearchText(m.name) === normalizeSearchText(item.model_name)
  );
  return match ? (match.category || '') : '';
}

function getGeneratorFreightConfig() {
  const enabled = Boolean(document.getElementById('genFreightEnabled')?.checked);
  const carrierId = document.getElementById('genFreightCarrierSelect')?.value || '';
  const carrierObj = (carrierId && carrierId !== 'custom')
    ? (state.contacts || []).find(c => c.type === 'transportadora' && String(c.id) === String(carrierId))
    : null;
  const carrierName = (document.getElementById('genFreightCarrierName')?.value || '').trim() || (carrierObj?.name || 'Transportadora');
  const destination = (document.getElementById('genFreightDestination')?.value || '').trim() || 'Barracão';
  const rateInputRaw = document.getElementById('genFreightRatePair')?.value;
  const manualBaseRate = Math.max(0, Number(rateInputRaw) || 0);
  const carrierRules = (carrierObj && carrierObj.freight_rules) ? carrierObj.freight_rules : {};
  const matchesCarrierBase = carrierObj && Math.abs(manualBaseRate - (Number(carrierObj.freight_rate_pair) || 0)) < 0.001;

  return {
    enabled,
    carrierId,
    carrierName,
    destination,
    baseRatePerPair: manualBaseRate,
    categoryRates: matchesCarrierBase ? carrierRules : {}
  };
}

function calculateGeneratorFreight(items, freightConfig) {
  if (!freightConfig || !freightConfig.enabled) {
    return { enabled: false, freightTotal: 0, totalPairs: 0, usedCategoryRule: false };
  }

  let totalPairs = 0;
  let freightTotal = 0;
  let usedCategoryRule = false;

  (items || []).forEach(item => {
    const qty = Math.max(1, Number(item.quantity) || 1);
    const ppg = Number(item.pairs_per_grade) || 12;
    const itemPairs = Number(item.total_pairs) || (qty * ppg);
    totalPairs += itemPairs;

    const cat = resolveGeneratorItemCategory(item);
    const catRate = (cat && freightConfig.categoryRates && freightConfig.categoryRates[cat] !== null && freightConfig.categoryRates[cat] !== undefined)
      ? Number(freightConfig.categoryRates[cat])
      : null;

    if (catRate !== null && !isNaN(catRate) && catRate >= 0) {
      usedCategoryRule = true;
      freightTotal += itemPairs * catRate;
    } else {
      freightTotal += itemPairs * (Number(freightConfig.baseRatePerPair) || 0);
    }
  });

  return {
    enabled: true,
    carrierName: freightConfig.carrierName,
    destination: freightConfig.destination,
    baseRatePerPair: freightConfig.baseRatePerPair,
    usedCategoryRule,
    totalPairs,
    freightTotal
  };
}

async function loadPendingListOrders() {
  try {
    const res = await fetch('/api/orders?list_generated=0');
    if (!res.ok) return;
    const pendingOrders = await res.json();
    state.pendingListOrders = pendingOrders;
    updateOrderSelectInGenerator();
  } catch (err) {
    console.error('Error loading pending list orders:', err);
  }
}

function updateOrderSelectInGenerator() {
  const pending = state.pendingListOrders || [];
  const count = pending.length;

  const navBadge = document.getElementById('countPendingLists');
  if (navBadge) navBadge.textContent = count;

  const genBadge = document.getElementById('genPendingCountBadge');
  if (genBadge) {
    genBadge.textContent = count === 0 ? 'Tudo em dia' : `${count} pendente(s)`;
    genBadge.className = count === 0
      ? 'px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80'
      : 'px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 border border-amber-200/80';
  }

  const sel = document.getElementById('genSelectOrder');
  if (!sel) return;

  const previousId = currentGeneratorOrderId;
  const placeholder = count === 0
    ? 'Todos os pedidos já tiveram suas listas feitas'
    : 'Selecione um pedido pendente de lista...';

  sel.innerHTML = `<option value="">${placeholder}</option>` +
    pending.map(o => `<option value="${o.id}">Pedido #${o.id} - ${escapeHtml(o.customer_name)} (${o.total_boxes} cx - ${formatDate(o.dispatch_friday)})</option>`).join('');

  if (previousId && pending.some(o => Number(o.id) === Number(previousId))) {
    sel.value = String(previousId);
  } else {
    sel.value = '';
    currentGeneratorOrderId = null;
    currentOrderCustomerName = '';
    const btnDone = document.getElementById('btnGenMarkDone');
    if (btnDone) btnDone.classList.add('hidden');
  }
}

async function loadOrderIntoGenerator() {
  const orderId = document.getElementById('genSelectOrder').value;
  const btnDone = document.getElementById('btnGenMarkDone');

  if (!orderId) {
    currentGeneratorOrderId = null;
    currentOrderCustomerPhone = '';
    currentOrderCustomerName = '';
    generatorItems = [];
    if (btnDone) btnDone.classList.add('hidden');
    renderGeneratorManualRows();
    updateGeneratorPreview();
    return;
  }

  currentGeneratorOrderId = Number(orderId);
  if (btnDone) btnDone.classList.remove('hidden');

  try {
    let ord = state.pendingListOrders.find(o => Number(o.id) === currentGeneratorOrderId);
    if (!ord) {
      const ordRes = await fetch(`/api/orders/${orderId}`);
      if (ordRes.ok) ord = await ordRes.json();
    }

    if (ord && ord.items) {
      generatorItems = ord.items.map(i => {
        const mod = (state.models || []).find(m =>
          (i.model_id && Number(m.id) === Number(i.model_id)) ||
          normalizeSearchText(m.name) === normalizeSearchText(i.model_name)
        );
        return {
          model_id: i.model_id || null,
          model_name: i.model_name,
          category: mod ? (mod.category || '') : '',
          color: i.color,
          cut_type: i.cut_type,
          quantity: i.quantity,
          pairs_per_grade: i.pairs_per_grade || 12,
          total_pairs: i.total_pairs || (i.quantity * (i.pairs_per_grade || 12)),
          grade_notes: i.grade_notes || '',
          unit_price: i.unit_price,
          total_price: i.total_price
        };
      });
      currentOrderCustomerPhone = ord.customer_phone || '';
      currentOrderCustomerName = ord.customer_name || '';
      const freightChk = document.getElementById('genFreightEnabled');
      if (freightChk) freightChk.checked = false;
      onGenFreightToggle();
      renderGeneratorManualRows();
      updateGeneratorPreview();
    }
  } catch (err) {
    console.error('Error loading order into generator:', err);
  }
}

async function markCurrentGeneratorOrderDone() {
  if (!currentGeneratorOrderId) return;
  const orderId = currentGeneratorOrderId;
  const ok = await markOrderListGenerated(orderId, 1);
  if (ok) {
    currentGeneratorOrderId = null;
    currentOrderCustomerPhone = '';
    currentOrderCustomerName = '';
    generatorItems = [];
    const sel = document.getElementById('genSelectOrder');
    if (sel) sel.value = '';
    const btnDone = document.getElementById('btnGenMarkDone');
    if (btnDone) btnDone.classList.add('hidden');
    renderGeneratorManualRows();
    updateGeneratorPreview();
    showToast(`Lista do Pedido #${orderId} marcada como feita.`);
  }
}

function renderGeneratorManualRows() {
  const container = document.getElementById('genManualItems');
  if (!container) return;

  if (!generatorItems || generatorItems.length === 0) {
    container.innerHTML = `
      <div class="p-4 rounded-lg border border-dashed border-slate-200 bg-slate-50/60 text-center text-xs text-slate-500">
        Nenhum item na lista. Selecione um pedido pendente acima ou clique em <strong>+ Adicionar Linha</strong>.
      </div>
    `;
    return;
  }

  container.innerHTML = generatorItems.map((item, idx) => `
    <div class="grid grid-cols-12 gap-1.5 items-center">
      <div class="col-span-3">
        <input type="text" class="w-full px-2 py-1.5 rounded-md border border-slate-300 text-xs focus:outline-none focus:border-slate-900" placeholder="Modelo" value="${escapeHtml(item.model_name)}" oninput="updateGeneratorItem(${idx}, 'model_name', this.value)">
      </div>
      <div class="col-span-2">
        <input type="text" class="w-full px-2 py-1.5 rounded-md border border-slate-300 text-xs focus:outline-none focus:border-slate-900" placeholder="Cor" value="${escapeHtml(item.color)}" oninput="updateGeneratorItem(${idx}, 'color', this.value)">
      </div>
      <div class="col-span-3">
        <select class="w-full px-1.5 py-1.5 rounded-md border border-slate-300 bg-white text-xs focus:outline-none focus:border-slate-900" onchange="updateGeneratorItem(${idx}, 'cut_type', this.value)" data-tooltip="Grade de numeração">
          <option value="baixa" ${item.cut_type === 'baixa' ? 'selected' : ''}>Baixa (34-39)</option>
          <option value="alta" ${item.cut_type === 'alta' ? 'selected' : ''}>Alta (38-43)</option>
          <option value="especial" ${item.cut_type === 'especial' ? 'selected' : ''}>Especial</option>
        </select>
      </div>
      <div class="col-span-1">
        <input type="number" min="1" class="w-full px-1.5 py-1.5 rounded-md border border-slate-300 text-xs tabular-nums focus:outline-none focus:border-slate-900" placeholder="Qtd" value="${item.quantity}" oninput="updateGeneratorItem(${idx}, 'quantity', Number(this.value))">
      </div>
      <div class="col-span-2">
        <input type="number" step="0.01" class="w-full px-2 py-1.5 rounded-md border border-slate-300 text-xs tabular-nums focus:outline-none focus:border-slate-900" placeholder="Preço/par" value="${item.unit_price}" oninput="updateGeneratorItem(${idx}, 'unit_price', Number(this.value))">
      </div>
      <div class="col-span-1 text-right">
        <button type="button" onclick="removeGeneratorRow(${idx})" class="p-1.5 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition" data-tooltip="Remover" aria-label="Remover">
          ${ICONS.x}
        </button>
      </div>
    </div>
  `).join('');
}

function addGeneratorManualRow() {
  generatorItems.push({
    model_name: 'Adidas Campus',
    color: 'Preto / Branco',
    cut_type: 'baixa',
    quantity: 1,
    pairs_per_grade: 12,
    total_pairs: 12,
    unit_price: 200
  });
  renderGeneratorManualRows();
  updateGeneratorPreview();
}

function removeGeneratorRow(idx) {
  generatorItems.splice(idx, 1);
  renderGeneratorManualRows();
  updateGeneratorPreview();
}

function updateGeneratorItem(idx, field, val) {
  if (generatorItems[idx]) {
    generatorItems[idx][field] = val;
    if (field === 'quantity') {
      const ppg = generatorItems[idx].pairs_per_grade || 12;
      generatorItems[idx].total_pairs = (Number(val) || 1) * ppg;
    }
    updateGeneratorPreview();
  }
}

function generateAsciiTreeClient(items, pixKey, pixName, customerName = '', discount = 0, freightResult = null) {
  if (!items || items.length === 0) {
    return 'Nenhum item selecionado.\n\nSelecione um pedido pendente acima ou clique em "+ Adicionar Linha" para gerar a lista.';
  }
  const divider = '--------------------------------';
  const lines = ['RESUMO DO PEDIDO'];

  if (customerName && customerName.trim()) {
    lines.push(`Cliente: ${customerName.trim()}`);
  }
  lines.push(divider);
  lines.push('');

  const modelMap = new Map();
  (items || []).forEach(item => {
    const mod = (item.model_name || 'Sem Modelo').trim();
    if (!modelMap.has(mod)) modelMap.set(mod, new Map());
    const colorMap = modelMap.get(mod);
    const col = (item.color || 'Padrão').trim();
    if (!colorMap.has(col)) colorMap.set(col, []);
    const qty = Math.max(1, Number(item.quantity) || 1);
    const pairsPerGrade = Number(item.pairs_per_grade) || 12;
    const totalPairs = Number(item.total_pairs) || (qty * pairsPerGrade);
    const unitPrice = Number(item.unit_price) || 0;
    const totalPrice = Number(item.total_price) || (totalPairs * unitPrice);

    colorMap.get(col).push({
      cut: (item.cut_type || 'baixa').toLowerCase(),
      qty,
      pairsPerGrade,
      totalPairs,
      gradeNotes: (item.grade_notes || '').trim(),
      unitPrice,
      totalPrice
    });
  });

  let totalBoxesAll = 0;
  let totalPairsAll = 0;
  let totalValueAll = 0;
  const fmtMoney = (v) => Number(v || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  Array.from(modelMap.entries()).forEach(([modName, colorMap]) => {
    let modBoxes = 0;
    let modPairs = 0;
    let modValue = 0;

    colorMap.forEach(cuts => {
      cuts.forEach(c => {
        modBoxes += c.qty;
        modPairs += c.totalPairs;
        modValue += c.totalPrice;
      });
    });

    totalBoxesAll += modBoxes;
    totalPairsAll += modPairs;
    totalValueAll += modValue;

    lines.push(`${modName} ${modBoxes} cx - R$ ${fmtMoney(modValue)}`);

    Array.from(colorMap.entries()).forEach(([colName, cuts]) => {
      const cutsText = cuts
        .map(c => {
          let gradeLabel = 'baixa';
          if (c.cut === 'alta') {
            gradeLabel = 'alta';
          } else if (c.cut === 'especial') {
            gradeLabel = c.gradeNotes ? `grade especial (${c.gradeNotes})` : 'grade especial';
          }
          const priceStr = Number.isInteger(c.unitPrice)
            ? String(c.unitPrice)
            : fmtMoney(c.unitPrice);
          return c.unitPrice > 0
            ? `${c.qty}x ${gradeLabel} ${priceStr}x${c.totalPairs} - R$ ${fmtMoney(c.totalPrice)}`
            : `${c.qty}x ${gradeLabel}`;
        })
        .join(' | ');
      lines.push(`- ${colName}: ${cutsText}`);
    });

    lines.push('');
  });

  lines.push(divider);
  lines.push(`Total de caixas: ${totalBoxesAll} cx`);
  const discNum = Math.max(0, Number(discount) || 0);
  const productsFinalVal = Math.max(0, totalValueAll - discNum);
  const hasFreight = Boolean(freightResult && freightResult.enabled);
  const freightVal = hasFreight ? Math.max(0, Number(freightResult.freightTotal) || 0) : 0;

  if (discNum > 0) {
    lines.push(`Subtotal: R$ ${fmtMoney(totalValueAll)}`);
    lines.push(`Dedução: - R$ ${fmtMoney(discNum)}`);
  }

  if (hasFreight) {
    if (discNum === 0) {
      lines.push(`Subtotal produtos: R$ ${fmtMoney(productsFinalVal)}`);
    }
    const freightDest = freightResult.destination ? `${freightResult.destination} - ` : '';
    lines.push(`Frete (${freightDest}${freightResult.carrierName}): R$ ${fmtMoney(freightVal)}`);
    lines.push(`Valor total: R$ ${fmtMoney(productsFinalVal + freightVal)}`);
  } else {
    lines.push(`Valor total: R$ ${fmtMoney(productsFinalVal)}`);
  }
  lines.push('');
  lines.push(`Chave: ${pixKey}`);
  lines.push(`Titular: ${pixName}`);

  return lines.join('\n');
}

function updateGeneratorPreview() {
  const pixKey = document.getElementById('genPixKey')?.value || state.settings.pix_key || '00000000000';
  const pixName = document.getElementById('genPixName')?.value || state.settings.pix_name || 'SUA DISTRIBUIDORA LTDA';
  const freightConfig = getGeneratorFreightConfig();
  const freightResult = calculateGeneratorFreight(generatorItems, freightConfig);

  const summaryEl = document.getElementById('genFreightRuleSummary');
  const totalEl = document.getElementById('genFreightTotalDisplay');
  const badgeEl = document.getElementById('genFreightStatusBadge');
  if (freightResult.enabled) {
    if (summaryEl) {
      summaryEl.textContent = freightResult.usedCategoryRule
        ? `${freightResult.totalPairs} pares · Regras por categoria aplicadas`
        : `${freightResult.totalPairs} pares × ${formatCurrency(freightResult.baseRatePerPair || 0)}/par`;
    }
    if (totalEl) totalEl.textContent = `Frete: ${formatCurrency(freightResult.freightTotal)}`;
    if (badgeEl) badgeEl.textContent = `${freightResult.destination || 'Barracão'} · ${formatCurrency(freightResult.freightTotal)}`;
  }

  const formattedText = generateAsciiTreeClient(generatorItems, pixKey, pixName, currentOrderCustomerName, 0, freightResult);
  const previewEl = document.getElementById('genAsciiPreview');
  if (previewEl) previewEl.textContent = formattedText;
}

async function copyGeneratorText() {
  if (!generatorItems || generatorItems.length === 0) {
    showToast('Selecione um pedido ou adicione itens à lista.', 'error');
    return;
  }
  const text = document.getElementById('genAsciiPreview')?.textContent;
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    if (currentGeneratorOrderId) {
      const orderId = currentGeneratorOrderId;
      currentGeneratorOrderId = null;
      currentOrderCustomerPhone = '';
      currentOrderCustomerName = '';
      generatorItems = [];
      await markOrderListGenerated(orderId, 1);
      renderGeneratorManualRows();
      updateGeneratorPreview();
      showToast(`Lista do Pedido #${orderId} copiada e marcada como feita.`);
    } else {
      showToast('Lista copiada com sucesso.');
    }
  } catch (err) {
    showToast('Erro ao copiar texto.', 'error');
  }
}

async function sendGeneratorWhatsApp() {
  if (!generatorItems || generatorItems.length === 0) {
    showToast('Selecione um pedido ou adicione itens à lista.', 'error');
    return;
  }
  const text = document.getElementById('genAsciiPreview')?.textContent;
  if (!text) return;
  const phone = currentOrderCustomerPhone;
  // Trigger WhatsApp redirect synchronously before any await so mobile/desktop apps launch reliably
  openWhatsApp(phone, text);
  if (currentGeneratorOrderId) {
    const orderId = currentGeneratorOrderId;
    currentGeneratorOrderId = null;
    currentOrderCustomerPhone = '';
    currentOrderCustomerName = '';
    generatorItems = [];
    await markOrderListGenerated(orderId, 1);
    renderGeneratorManualRows();
    updateGeneratorPreview();
    showToast(`WhatsApp aberto para o Pedido #${orderId} e lista marcada como feita.`);
  }
}

// ========================================================
// 6. ETIQUETAS DE ENVIO (IMPRESSORA TÉRMICA ZEBRA)
// ========================================================
const LABEL_STORAGE_KEYS = {
  size: 'sneakerflow_label_size_v1',
  recent: 'sneakerflow_label_recent_v1',
  customerMap: 'sneakerflow_label_customer_map_v1',
  textSettings: 'sneakerflow_label_text_settings_v1'
};

const DEFAULT_LABEL_TEXT_SETTINGS = {
  fontFamily: 'condensed',
  sizeScale: 1.0,
  recipientBold: true,
  recipientUnderline: false,
  recipientAlign: 'center',
  destinationBold: true,
  destinationUnderline: false,
  headerBold: true,
  headerUnderline: false
};

function getLabelFontFamilyCss(familyKey) {
  switch (familyKey) {
    case 'sans':
      return "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
    case 'mono':
      return "'JetBrains Mono', 'Courier New', Courier, monospace";
    case 'serif':
      return "Georgia, 'Times New Roman', Times, serif";
    case 'condensed':
    default:
      return "'Arial Narrow', 'Bahnschrift Condensed', 'Helvetica Neue', Arial, sans-serif";
  }
}

function getLabelTextSettings() {
  if (!state.labelTextSettings) {
    state.labelTextSettings = loadSavedLabelTextSettings();
  }
  return state.labelTextSettings;
}

function loadSavedLabelTextSettings() {
  const saved = getLabelStorageJson(LABEL_STORAGE_KEYS.textSettings, null);
  const merged = { ...DEFAULT_LABEL_TEXT_SETTINGS, ...(saved || {}) };
  state.labelTextSettings = merged;
  return merged;
}

function saveLabelTextSettings() {
  setLabelStorageJson(LABEL_STORAGE_KEYS.textSettings, state.labelTextSettings || DEFAULT_LABEL_TEXT_SETTINGS);
}

function openLabelTextSettingsModal() {
  getLabelTextSettings();
  syncModalLabelTextControls();
  updateModalLabelPreview();
  openModal('modalLabelTextSettings');
}

function syncModalLabelTextControls() {
  const s = getLabelTextSettings();

  const fontSel = document.getElementById('labelTextFontFamily');
  if (fontSel) fontSel.value = s.fontFamily || 'condensed';

  document.querySelectorAll('.label-scale-btn').forEach(btn => {
    const scale = parseFloat(btn.dataset.scale);
    const isActive = Math.abs(scale - (s.sizeScale || 1.0)) < 0.01;
    btn.className = `label-scale-btn px-2.5 py-2 rounded-lg border text-xs transition text-center ${
      isActive
        ? 'font-semibold text-white bg-slate-900 border-slate-900 shadow-xs'
        : 'font-medium text-slate-700 bg-white border-slate-300 hover:bg-slate-50'
    }`;
    const subSpan = btn.querySelector('span');
    if (subSpan) {
      subSpan.className = `text-[10px] font-normal ${isActive ? 'text-slate-300' : 'text-slate-500'}`;
    }
  });

  const updateToggleBtn = (btnId, active) => {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    btn.className = `px-3 py-1.5 rounded-lg border text-xs transition ${
      active
        ? 'font-bold text-white bg-slate-900 border-slate-900 shadow-xs'
        : 'font-medium text-slate-700 bg-white border-slate-300 hover:bg-slate-50'
    }`;
  };

  updateToggleBtn('btnToggleRecBold', s.recipientBold);
  updateToggleBtn('btnToggleRecUnderline', s.recipientUnderline);
  updateToggleBtn('btnToggleDestBold', s.destinationBold);
  updateToggleBtn('btnToggleDestUnderline', s.destinationUnderline);
  updateToggleBtn('btnToggleHeaderBold', s.headerBold);
  updateToggleBtn('btnToggleHeaderUnderline', s.headerUnderline);

  const btnLeft = document.getElementById('btnRecAlignLeft');
  const btnCenter = document.getElementById('btnRecAlignCenter');
  const isLeft = s.recipientAlign === 'left';
  if (btnLeft) {
    btnLeft.className = `px-2 py-1 rounded text-xs transition ${
      isLeft ? 'font-semibold text-white bg-slate-900' : 'text-slate-600 hover:text-slate-900'
    }`;
  }
  if (btnCenter) {
    btnCenter.className = `px-2 py-1 rounded text-xs transition ${
      !isLeft ? 'font-semibold text-white bg-slate-900' : 'text-slate-600 hover:text-slate-900'
    }`;
  }
}

function updateModalLabelPreview() {
  const s = getLabelTextSettings();
  const paper = document.getElementById('modalLabelPreviewPaper');
  const meta = document.getElementById('modalPreviewFontMeta');
  const recEl = document.getElementById('modalPreviewRecipient');
  const destEl = document.getElementById('modalPreviewDest');
  const volEl = document.getElementById('modalPreviewVol');
  const headEl = document.getElementById('modalPreviewHeader');

  if (!paper) return;

  paper.style.fontFamily = getLabelFontFamilyCss(s.fontFamily);

  const fontLabels = {
    condensed: 'Condensada',
    sans: 'Sem Serifa',
    mono: 'Monoespaçada',
    serif: 'Com Serifa'
  };
  const pct = Math.round((s.sizeScale || 1.0) * 100);
  if (meta) {
    meta.textContent = `${fontLabels[s.fontFamily] || 'Condensada'} · ${pct}%`;
  }

  const currentRec = (document.getElementById('labelRecipient')?.value || '').trim().toUpperCase() || 'SANTIAGO / GUINHO';
  const currentDest = (document.getElementById('labelDestination')?.value || '').trim().toUpperCase() || 'BARRACAO';
  const currentVols = document.getElementById('labelVolumes')?.value || '1';
  const currentUnit = document.getElementById('labelVolumeUnit')?.value || 'VL';
  const currentHeader = (document.getElementById('labelHeader')?.value || '').trim().toUpperCase();
  const currentNf = (document.getElementById('labelInvoiceNumber')?.value || '').trim().toUpperCase();
  const topLine = getLabelTopLine({ header: currentHeader, invoiceNumber: currentNf }) || 'LK DISTRIBUIDORA - NF: 048.121.006';

  if (headEl) {
    headEl.textContent = topLine;
    headEl.style.fontWeight = s.headerBold ? '800' : '400';
    headEl.style.textDecoration = s.headerUnderline ? 'underline' : 'none';
  }

  if (recEl) {
    recEl.textContent = currentRec;
    recEl.style.fontWeight = s.recipientBold ? '900' : '500';
    recEl.style.textDecoration = s.recipientUnderline ? 'underline' : 'none';
    recEl.style.textAlign = s.recipientAlign || 'center';
    recEl.style.fontSize = `${(1.15 * s.sizeScale).toFixed(2)}rem`;
  }

  if (destEl) {
    destEl.textContent = currentDest;
    destEl.style.fontWeight = s.destinationBold ? '900' : '500';
    destEl.style.textDecoration = s.destinationUnderline ? 'underline' : 'none';
    destEl.style.fontSize = `${(1.0 * s.sizeScale).toFixed(2)}rem`;
  }

  if (volEl) {
    volEl.textContent = `${currentVols} ${currentUnit}`;
    volEl.style.fontWeight = s.destinationBold ? '900' : '500';
    volEl.style.fontSize = `${(1.0 * s.sizeScale).toFixed(2)}rem`;
  }
}

function onModalTextSettingChanged() {
  const s = getLabelTextSettings();
  const fontSel = document.getElementById('labelTextFontFamily');
  if (fontSel) s.fontFamily = fontSel.value;
  saveLabelTextSettings();
  syncModalLabelTextControls();
  updateModalLabelPreview();
  updateLabelPreview();
}

function setLabelSizeScale(scale) {
  const s = getLabelTextSettings();
  s.sizeScale = Number(scale) || 1.0;
  saveLabelTextSettings();
  syncModalLabelTextControls();
  updateModalLabelPreview();
  updateLabelPreview();
}

function toggleLabelSetting(key) {
  const s = getLabelTextSettings();
  s[key] = !s[key];
  saveLabelTextSettings();
  syncModalLabelTextControls();
  updateModalLabelPreview();
  updateLabelPreview();
}

function setLabelRecipientAlign(align) {
  const s = getLabelTextSettings();
  s.recipientAlign = align === 'left' ? 'left' : 'center';
  saveLabelTextSettings();
  syncModalLabelTextControls();
  updateModalLabelPreview();
  updateLabelPreview();
}

function resetLabelTextSettings() {
  state.labelTextSettings = { ...DEFAULT_LABEL_TEXT_SETTINGS };
  saveLabelTextSettings();
  syncModalLabelTextControls();
  updateModalLabelPreview();
  updateLabelPreview();
  showToast('Formatação restaurada para o padrão Zebra.');
}

const DEFAULT_LABEL_DESTINATIONS = ['BARRACAO', 'FOZ', 'FOZ DO IGUAÇU', 'REDESPACHO'];

let labelOrdersCache = [];
let currentLabelOrderCustomerName = '';
let currentLabelOrderCustomerId = null;

function initLabelGenerator() {
  loadSavedLabelSize();
  loadSavedLabelTextSettings();
  renderQuickDestinations();
  renderRecentLabels();
  loadOrdersForLabels();
  updateLabelPreview();
}

function getLabelStorageJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (_) {
    return fallback;
  }
}

function setLabelStorageJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (_) {}
}

function loadSavedLabelSize() {
  const saved = getLabelStorageJson(LABEL_STORAGE_KEYS.size, { preset: '100x50', widthMm: 100, heightMm: 50 });
  const presetEl = document.getElementById('labelSizePreset');
  const wEl = document.getElementById('labelCustomWidth');
  const hEl = document.getElementById('labelCustomHeight');
  const customRow = document.getElementById('labelCustomSizeRow');

  if (presetEl) presetEl.value = saved.preset || '100x50';
  if (wEl) wEl.value = saved.widthMm || 100;
  if (hEl) hEl.value = saved.heightMm || 50;
  if (customRow) customRow.classList.toggle('hidden', saved.preset !== 'custom');
}

function getLabelDimensionsMm() {
  const preset = document.getElementById('labelSizePreset')?.value || '100x50';
  if (preset === 'custom') {
    const w = Math.max(30, Math.min(200, Number(document.getElementById('labelCustomWidth')?.value) || 100));
    const h = Math.max(20, Math.min(200, Number(document.getElementById('labelCustomHeight')?.value) || 50));
    return { preset: 'custom', widthMm: w, heightMm: h };
  }
  const parts = preset.split('x').map(Number);
  return {
    preset,
    widthMm: parts[0] || 100,
    heightMm: parts[1] || 50
  };
}

function onLabelSizePresetChange() {
  const preset = document.getElementById('labelSizePreset')?.value || '100x50';
  const customRow = document.getElementById('labelCustomSizeRow');
  if (customRow) customRow.classList.toggle('hidden', preset !== 'custom');

  const dims = getLabelDimensionsMm();
  setLabelStorageJson(LABEL_STORAGE_KEYS.size, dims);
  updateLabelPreview();
}

function onLabelCustomSizeChange() {
  const dims = getLabelDimensionsMm();
  setLabelStorageJson(LABEL_STORAGE_KEYS.size, dims);
  updateLabelPreview();
}

async function loadOrdersForLabels() {
  try {
    const res = await fetch('/api/orders?label_generated=0');
    if (res.ok) {
      labelOrdersCache = await res.json();
    } else {
      labelOrdersCache = (state.orders || []).filter(o => Number(o.label_generated) !== 1);
    }
  } catch (_) {
    labelOrdersCache = (state.orders || []).filter(o => Number(o.label_generated) !== 1);
  }
  populateLabelOrderSelect();
}

function populateLabelOrderSelect() {
  const sel = document.getElementById('labelOrderSelect');
  if (!sel) return;
  const currentVal = sel.value;

  const orders = labelOrdersCache || [];
  const count = orders.length;

  const badge = document.getElementById('labelPendingCountBadge');
  if (badge) {
    badge.textContent = count === 0 ? 'Tudo em dia' : `${count} pendente(s)`;
    badge.className = count === 0
      ? 'px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80'
      : 'px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 border border-amber-200/80';
  }

  const placeholder = count === 0
    ? 'Preenchimento manual (todos os pedidos já com etiqueta)'
    : 'Preenchimento manual (sem pedido)';

  sel.innerHTML = `<option value="">${placeholder}</option>` +
    orders.map(o => {
      const boxes = Number(o.total_boxes) || 1;
      return `<option value="${o.id}">Pedido #${o.id} - ${escapeHtml(o.customer_name)} (${boxes} cx - Despacho ${formatDate(o.dispatch_friday)})</option>`;
    }).join('');

  if (currentVal && orders.some(o => String(o.id) === String(currentVal))) {
    sel.value = currentVal;
  }
}

async function openLabelForOrder(orderId) {
  switchTab('tab-labels');
  await loadOrdersForLabels();
  if (!labelOrdersCache.some(o => Number(o.id) === Number(orderId))) {
    try {
      const res = await fetch(`/api/orders/${orderId}`);
      if (res.ok) {
        const ord = await res.json();
        labelOrdersCache.unshift(ord);
        populateLabelOrderSelect();
      }
    } catch (_) {}
  }
  const sel = document.getElementById('labelOrderSelect');
  if (sel) {
    sel.value = String(orderId);
    loadOrderIntoLabel();
  }
}

function loadOrderIntoLabel() {
  const sel = document.getElementById('labelOrderSelect');
  const orderId = sel?.value;
  const hintBox = document.getElementById('labelOrderClientHint');
  const hintText = document.getElementById('labelOrderClientHintText');

  if (!orderId) {
    currentLabelOrderCustomerName = '';
    currentLabelOrderCustomerId = null;
    if (hintBox) hintBox.classList.add('hidden');
    updateLabelPreview();
    return;
  }

  const orders = labelOrdersCache.length > 0 ? labelOrdersCache : (state.orders || []);
  const ord = orders.find(o => String(o.id) === String(orderId));
  if (!ord) return;

  currentLabelOrderCustomerName = ord.customer_name || '';
  currentLabelOrderCustomerId = ord.customer_id || null;

  const customerMap = getLabelStorageJson(LABEL_STORAGE_KEYS.customerMap, {});
  const savedProfile = currentLabelOrderCustomerId ? customerMap[String(currentLabelOrderCustomerId)] : null;

  const totalBoxes = Math.max(1, Number(ord.total_boxes) || 1);

  document.getElementById('labelRecipient').value = (savedProfile && savedProfile.recipient)
    ? savedProfile.recipient
    : currentLabelOrderCustomerName;

  if (savedProfile && savedProfile.destination) {
    document.getElementById('labelDestination').value = savedProfile.destination;
  }
  if (savedProfile && savedProfile.header !== undefined) {
    document.getElementById('labelHeader').value = savedProfile.header;
  }
  if (savedProfile && savedProfile.unit) {
    document.getElementById('labelVolumeUnit').value = savedProfile.unit;
  }

  // Always clear NF when switching to another order so a previous invoice number is never reused by mistake
  const invEl = document.getElementById('labelInvoiceNumber');
  if (invEl) invEl.value = '';

  document.getElementById('labelVolumes').value = totalBoxes;
  const syncCopies = document.getElementById('labelSyncCopies')?.checked !== false;
  if (syncCopies) {
    document.getElementById('labelCopies').value = totalBoxes;
  }

  if (hintBox && hintText) {
    hintText.textContent = savedProfile && savedProfile.recipient && savedProfile.recipient.toUpperCase() !== currentLabelOrderCustomerName.toUpperCase()
      ? `Cliente: ${currentLabelOrderCustomerName} (último destinatário carregado)`
      : `Cliente do pedido: ${currentLabelOrderCustomerName}`;
    hintBox.classList.remove('hidden');
  }

  updateLabelPreview();
}

function restoreLabelOrderClientName() {
  if (!currentLabelOrderCustomerName) return;
  document.getElementById('labelRecipient').value = currentLabelOrderCustomerName;
  updateLabelPreview();
}

function clearLabelForm() {
  const sel = document.getElementById('labelOrderSelect');
  if (sel) sel.value = '';
  currentLabelOrderCustomerName = '';
  currentLabelOrderCustomerId = null;
  document.getElementById('labelOrderClientHint')?.classList.add('hidden');
  document.getElementById('labelRecipient').value = '';
  document.getElementById('labelDestination').value = '';
  document.getElementById('labelHeader').value = '';
  const invEl = document.getElementById('labelInvoiceNumber');
  if (invEl) invEl.value = '';
  document.getElementById('labelVolumes').value = 1;
  document.getElementById('labelCopies').value = 1;
  const syncEl = document.getElementById('labelSyncCopies');
  if (syncEl) syncEl.checked = true;
  const seqEl = document.getElementById('labelSequentialVolumes');
  if (seqEl) seqEl.checked = false;
  updateLabelPreview();
}

function onLabelVolumesInput() {
  const volumes = Math.max(1, parseInt(document.getElementById('labelVolumes')?.value, 10) || 1);
  const syncEl = document.getElementById('labelSyncCopies');
  if (syncEl && syncEl.checked) {
    document.getElementById('labelCopies').value = volumes;
  }
  updateLabelPreview();
}

function onLabelCopiesInput() {
  const volumes = Math.max(1, parseInt(document.getElementById('labelVolumes')?.value, 10) || 1);
  const copies = Math.max(1, parseInt(document.getElementById('labelCopies')?.value, 10) || 1);
  const syncEl = document.getElementById('labelSyncCopies');
  if (syncEl && copies !== volumes) {
    syncEl.checked = false;
  }
  updateLabelPreview();
}

function syncLabelCopiesToVolumes() {
  const volumes = Math.max(1, parseInt(document.getElementById('labelVolumes')?.value, 10) || 1);
  document.getElementById('labelCopies').value = volumes;
  const syncEl = document.getElementById('labelSyncCopies');
  if (syncEl) syncEl.checked = true;
  updateLabelPreview();
}

function formatLabelVolumeText(volumes, unit, copyIndex = null, sequential = false) {
  const v = Math.max(1, parseInt(volumes, 10) || 1);
  const u = (unit || 'VL').toUpperCase();
  if (sequential && copyIndex !== null) {
    return `${copyIndex}/${v} ${u}`;
  }
  return `${v} ${u}`;
}

function formatInvoiceText(raw) {
  const val = String(raw || '').trim().toUpperCase();
  if (!val) return '';
  if (/^NF[\s:\-.]/i.test(val) || val === 'NF') return val;
  return `NF: ${val}`;
}

function getLabelTopLine(data) {
  const parts = [];
  if (data.header) parts.push(data.header);
  const nfText = formatInvoiceText(data.invoiceNumber);
  if (nfText) parts.push(nfText);
  return parts.join(' - ');
}

function getLabelFormData() {
  const header = (document.getElementById('labelHeader')?.value || '').trim().toUpperCase();
  const invoiceNumber = (document.getElementById('labelInvoiceNumber')?.value || '').trim().toUpperCase();
  const recipient = (document.getElementById('labelRecipient')?.value || '').trim().toUpperCase();
  const destination = (document.getElementById('labelDestination')?.value || '').trim().toUpperCase();
  const volumes = Math.max(1, parseInt(document.getElementById('labelVolumes')?.value, 10) || 1);
  const unit = (document.getElementById('labelVolumeUnit')?.value || 'VL').toUpperCase();
  const copies = Math.max(1, Math.min(200, parseInt(document.getElementById('labelCopies')?.value, 10) || 1));
  const sequential = Boolean(document.getElementById('labelSequentialVolumes')?.checked);
  const dims = getLabelDimensionsMm();
  return { header, invoiceNumber, recipient, destination, volumes, unit, copies, sequential, ...dims };
}

function computeLabelTypographyScale(data) {
  const textSettings = getLabelTextSettings();
  const scaleMult = Number(textSettings.sizeScale) || 1.0;
  const hasHeader = Boolean(getLabelTopLine(data));
  const recLen = Math.max(1, (data.recipient || 'NOME DO DESTINATARIO').length);
  const bottomLen = Math.max(1, `${data.destination || 'LOCAL'} ${formatLabelVolumeText(data.volumes, data.unit, 1, data.sequential)}`.length);

  // Preview rem sizes
  let recRem = hasHeader ? 1.55 : 1.95;
  if (recLen > 24) recRem *= 0.72;
  else if (recLen > 18) recRem *= 0.84;

  let botRem = hasHeader ? 1.35 : 1.65;
  if (bottomLen > 24) botRem *= 0.74;
  else if (bottomLen > 18) botRem *= 0.85;

  // Print mm sizes proportional to label height (base 50mm)
  const hScale = Math.max(0.7, Math.min(1.6, data.heightMm / 50));
  const wScale = Math.max(0.65, Math.min(1.4, data.widthMm / 100));
  const sizeFactor = Math.min(hScale, wScale);

  let headerMm = 5.2 * sizeFactor;
  let recMm = (hasHeader ? 8.2 : 10.6) * sizeFactor;
  if (recLen > 26) recMm *= 0.68;
  else if (recLen > 20) recMm *= 0.8;
  else if (recLen > 15) recMm *= 0.9;

  let botMm = (hasHeader ? 7.4 : 9.2) * sizeFactor;
  if (bottomLen > 24) botMm *= 0.7;
  else if (bottomLen > 18) botMm *= 0.84;

  return {
    recRem: (recRem * scaleMult).toFixed(2),
    botRem: (botRem * scaleMult).toFixed(2),
    headerMm: (headerMm * scaleMult).toFixed(1),
    recMm: (recMm * scaleMult).toFixed(1),
    botMm: (botMm * scaleMult).toFixed(1)
  };
}

function updateLabelPreview() {
  const data = getLabelFormData();
  const textSettings = getLabelTextSettings();
  const paper = document.getElementById('thermalLabelPaper');
  const headerEl = document.getElementById('previewLabelHeader');
  const recEl = document.getElementById('previewLabelRecipient');
  const destEl = document.getElementById('previewLabelDestination');
  const volEl = document.getElementById('previewLabelVolume');
  const metaEl = document.getElementById('labelPreviewMeta');
  const btnTextEl = document.getElementById('btnPrintThermalLabelText');

  if (!paper) return;

  paper.style.aspectRatio = `${data.widthMm} / ${data.heightMm}`;
  paper.style.fontFamily = getLabelFontFamilyCss(textSettings.fontFamily);

  const scale = computeLabelTypographyScale(data);
  const topLine = getLabelTopLine(data);

  if (topLine) {
    headerEl.textContent = topLine;
    headerEl.style.fontWeight = textSettings.headerBold ? '800' : '400';
    headerEl.style.textDecoration = textSettings.headerUnderline ? 'underline' : 'none';
    headerEl.classList.remove('hidden');
  } else {
    headerEl.textContent = '';
    headerEl.classList.add('hidden');
  }

  recEl.textContent = data.recipient || 'NOME DO DESTINATÁRIO';
  recEl.style.fontSize = `${scale.recRem}rem`;
  recEl.style.fontWeight = textSettings.recipientBold ? '900' : '500';
  recEl.style.textDecoration = textSettings.recipientUnderline ? 'underline' : 'none';
  recEl.style.textAlign = textSettings.recipientAlign || 'center';
  recEl.style.opacity = data.recipient ? '1' : '0.35';

  destEl.textContent = data.destination || 'LOCAL DE ENVIO';
  destEl.style.fontWeight = textSettings.destinationBold ? '900' : '500';
  destEl.style.textDecoration = textSettings.destinationUnderline ? 'underline' : 'none';
  destEl.style.opacity = data.destination ? '1' : '0.35';

  volEl.textContent = formatLabelVolumeText(data.volumes, data.unit, 1, data.sequential);
  volEl.style.fontWeight = textSettings.destinationBold ? '900' : '500';

  const bottomEl = document.getElementById('previewLabelBottom');
  if (bottomEl) bottomEl.style.fontSize = `${scale.botRem}rem`;

  if (metaEl) {
    const fontLabels = {
      condensed: 'Condensada',
      sans: 'Sem Serifa',
      mono: 'Mono',
      serif: 'Serifa'
    };
    const fName = fontLabels[textSettings.fontFamily] || 'Condensada';
    const scalePct = Math.round((textSettings.sizeScale || 1.0) * 100);
    metaEl.textContent = `${data.widthMm} x ${data.heightMm} mm · ${fName} (${scalePct}%) · ${data.copies} ${data.copies === 1 ? 'etiqueta' : 'etiquetas'}`;
  }
  if (btnTextEl) {
    btnTextEl.textContent = data.copies === 1
      ? 'Imprimir 1 Etiqueta'
      : `Imprimir ${data.copies} Etiquetas`;
  }
}

function renderQuickDestinations() {
  const recent = getLabelStorageJson(LABEL_STORAGE_KEYS.recent, []);
  const destinations = [...DEFAULT_LABEL_DESTINATIONS];
  for (const r of recent) {
    if (r.destination && !destinations.includes(r.destination)) {
      destinations.push(r.destination);
    }
  }
  const topList = destinations.slice(0, 8);

  const datalist = document.getElementById('labelDestinationSuggestions');
  if (datalist) {
    datalist.innerHTML = topList.map(d => `<option value="${escapeHtml(d)}">`).join('');
  }

  const chipsEl = document.getElementById('labelQuickDestinations');
  if (chipsEl) {
    chipsEl.innerHTML = topList.map(d => `
      <button type="button" onclick="applyQuickLabelDestination('${escapeHtml(d).replace(/'/g, "\\'")}')"
        class="px-2.5 py-1 rounded-md text-[11px] font-semibold text-slate-700 bg-slate-100 border border-slate-200 hover:bg-slate-200 transition">
        ${escapeHtml(d)}
      </button>
    `).join('');
  }
}

function applyQuickLabelDestination(dest) {
  const input = document.getElementById('labelDestination');
  if (input) {
    input.value = dest;
    updateLabelPreview();
  }
}

function saveLabelToHistory(data) {
  const recent = getLabelStorageJson(LABEL_STORAGE_KEYS.recent, []);
  const entry = {
    header: data.header,
    invoiceNumber: data.invoiceNumber || '',
    recipient: data.recipient,
    destination: data.destination,
    volumes: data.volumes,
    unit: data.unit,
    copies: data.copies,
    sequential: data.sequential
  };

  // Deduplicate by recipient + destination + header
  const filtered = recent.filter(r =>
    !(r.recipient === entry.recipient && r.destination === entry.destination && (r.header || '') === entry.header)
  );
  filtered.unshift(entry);
  setLabelStorageJson(LABEL_STORAGE_KEYS.recent, filtered.slice(0, 10));

  if (currentLabelOrderCustomerId) {
    const customerMap = getLabelStorageJson(LABEL_STORAGE_KEYS.customerMap, {});
    customerMap[String(currentLabelOrderCustomerId)] = {
      header: data.header,
      recipient: data.recipient,
      destination: data.destination,
      unit: data.unit
    };
    setLabelStorageJson(LABEL_STORAGE_KEYS.customerMap, customerMap);
  }

  renderQuickDestinations();
  renderRecentLabels();
}

function renderRecentLabels() {
  const container = document.getElementById('recentLabelsContainer');
  const clearBtn = document.getElementById('btnClearRecentLabels');
  if (!container) return;

  const recent = getLabelStorageJson(LABEL_STORAGE_KEYS.recent, []);
  if (clearBtn) clearBtn.classList.toggle('hidden', recent.length === 0);

  if (recent.length === 0) {
    container.innerHTML = `
      <div class="col-span-full p-4 rounded-xl bg-slate-50 border border-slate-200 text-center text-xs text-slate-500">
        As etiquetas impressas aparecerão aqui para reimpressão em 1 clique.
      </div>
    `;
    return;
  }

  container.innerHTML = recent.map((item, idx) => {
    const topLine = getLabelTopLine(item);
    return `
    <button type="button" onclick="applyRecentLabel(${idx})"
      class="text-left p-3 rounded-xl bg-white border border-slate-200 hover:border-slate-400 hover:bg-slate-50 transition">
      ${topLine ? `<div class="text-[10px] font-semibold uppercase tracking-wide text-slate-500 truncate">${escapeHtml(topLine)}</div>` : ''}
      <div class="text-xs font-bold text-slate-900 truncate">${escapeHtml(item.recipient)}</div>
      <div class="flex items-center justify-between gap-2 mt-1 text-[11px] text-slate-600">
        <span class="truncate">${escapeHtml(item.destination)}</span>
        <span class="font-semibold text-slate-800 shrink-0 tabular-nums">${escapeHtml(formatLabelVolumeText(item.volumes, item.unit))}</span>
      </div>
    </button>
  `;
  }).join('');
}

function applyRecentLabel(idx) {
  const recent = getLabelStorageJson(LABEL_STORAGE_KEYS.recent, []);
  const item = recent[idx];
  if (!item) return;

  document.getElementById('labelHeader').value = item.header || '';
  const invEl = document.getElementById('labelInvoiceNumber');
  if (invEl) invEl.value = item.invoiceNumber || '';
  document.getElementById('labelRecipient').value = item.recipient || '';
  document.getElementById('labelDestination').value = item.destination || '';
  document.getElementById('labelVolumes').value = item.volumes || 1;
  document.getElementById('labelVolumeUnit').value = item.unit || 'VL';
  document.getElementById('labelCopies').value = item.copies || item.volumes || 1;
  const seqEl = document.getElementById('labelSequentialVolumes');
  if (seqEl) seqEl.checked = Boolean(item.sequential);
  updateLabelPreview();
}

function clearRecentLabels() {
  setLabelStorageJson(LABEL_STORAGE_KEYS.recent, []);
  renderRecentLabels();
  renderQuickDestinations();
  showToast('Histórico de etiquetas limpo.');
}

function buildThermalPrintHtml(data) {
  const textSettings = getLabelTextSettings();
  const fontFamilyCss = getLabelFontFamilyCss(textSettings.fontFamily);
  const scale = computeLabelTypographyScale(data);
  const topLine = getLabelTopLine(data);
  const pages = [];

  for (let i = 1; i <= data.copies; i++) {
    const volText = formatLabelVolumeText(data.volumes, data.unit, i, data.sequential);
    const isLast = i === data.copies;
    pages.push(`
      <div class="label-sheet${isLast ? ' last-sheet' : ''}">
        ${topLine ? `<div class="line-header">${escapeHtml(topLine)}</div>` : ''}
        <div class="line-recipient">${escapeHtml(data.recipient)}</div>
        <div class="line-bottom">
          <span class="line-dest">${escapeHtml(data.destination)}</span>
          <span class="line-vol">${escapeHtml(volText)}</span>
        </div>
      </div>
    `);
  }

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<title>Etiqueta - ${escapeHtml(data.recipient)}</title>
<style>
  @page {
    size: ${data.widthMm}mm ${data.heightMm}mm;
    margin: 0;
  }
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  html, body {
    width: ${data.widthMm}mm;
    background: #ffffff;
    color: #000000;
    font-family: ${fontFamilyCss};
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .label-sheet {
    width: ${data.widthMm}mm;
    height: ${data.heightMm}mm;
    padding: 2.5mm 3.5mm;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    gap: 2.2mm;
    overflow: hidden;
    text-transform: uppercase;
    page-break-after: always;
    break-after: page;
  }
  .label-sheet.last-sheet {
    page-break-after: auto;
    break-after: auto;
  }
  .line-header {
    width: 100%;
    font-weight: ${textSettings.headerBold ? '800' : '400'};
    text-decoration: ${textSettings.headerUnderline ? 'underline' : 'none'};
    font-size: ${scale.headerMm}mm;
    line-height: 1.08;
    letter-spacing: 0.02em;
    word-break: break-word;
  }
  .line-recipient {
    width: 100%;
    font-weight: ${textSettings.recipientBold ? '900' : '500'};
    text-decoration: ${textSettings.recipientUnderline ? 'underline' : 'none'};
    text-align: ${textSettings.recipientAlign || 'center'};
    font-size: ${scale.recMm}mm;
    line-height: 1.06;
    word-break: break-word;
  }
  .line-bottom {
    width: 100%;
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 3mm;
    font-weight: ${textSettings.destinationBold ? '900' : '500'};
    font-size: ${scale.botMm}mm;
    line-height: 1.06;
  }
  .line-dest {
    text-align: left;
    word-break: break-word;
    text-decoration: ${textSettings.destinationUnderline ? 'underline' : 'none'};
  }
  .line-vol {
    text-align: right;
    white-space: nowrap;
    flex-shrink: 0;
  }
</style>
</head>
<body>${pages.join('')}</body>
</html>`;
}

function printThermalLabels() {
  const data = getLabelFormData();
  if (!data.recipient) {
    showToast('Informe o Nome do Destinatário antes de imprimir.', 'error');
    document.getElementById('labelRecipient')?.focus();
    return;
  }
  if (!data.destination) {
    showToast('Informe o Local de Envio antes de imprimir.', 'error');
    document.getElementById('labelDestination')?.focus();
    return;
  }

  const selectedOrderId = Number(document.getElementById('labelOrderSelect')?.value) || 0;
  saveLabelToHistory(data);
  if (selectedOrderId) {
    markOrderLabelGenerated(selectedOrderId, 1);
    const sel = document.getElementById('labelOrderSelect');
    if (sel) sel.value = '';
    document.getElementById('labelOrderClientHint')?.classList.add('hidden');
  }

  const existingFrame = document.getElementById('thermalPrintFrame');
  if (existingFrame) existingFrame.remove();

  const iframe = document.createElement('iframe');
  iframe.id = 'thermalPrintFrame';
  iframe.setAttribute('aria-hidden', 'true');
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  document.body.appendChild(iframe);

  const doc = iframe.contentWindow.document;
  doc.open();
  doc.write(buildThermalPrintHtml(data));
  doc.close();

  setTimeout(() => {
    try {
      iframe.contentWindow.focus();
      iframe.contentWindow.print();
    } catch (err) {
      console.error('Thermal print error:', err);
      showToast('Não foi possível abrir o diálogo de impressão.', 'error');
    }
  }, 80);
}

function sanitizeZplText(str) {
  return String(str || '')
    .replace(/[\^~]/g, ' ')
    .replace(/\r?\n/g, ' ')
    .trim();
}

function generateZplCode(data) {
  const textSettings = getLabelTextSettings();
  const scaleMult = Number(textSettings.sizeScale) || 1.0;
  const dpiPerMm = 8; // Standard Zebra 203 DPI
  const pw = Math.round(data.widthMm * dpiPerMm);
  const ll = Math.round(data.heightMm * dpiPerMm);
  const marginX = Math.round(3 * dpiPerMm);
  const usableW = pw - (marginX * 2);

  const header = sanitizeZplText(getLabelTopLine(data));
  const recipient = sanitizeZplText(data.recipient);
  const destination = sanitizeZplText(data.destination);

  let recFontH = Math.round((recipient.length > 22 ? ll * 0.22 : ll * 0.27) * scaleMult);
  let recFontW = Math.round(recFontH * 0.62);
  let botFontH = Math.round(ll * 0.24 * scaleMult);
  let botFontW = Math.round(botFontH * 0.62);
  let headFontH = Math.round(ll * 0.14 * scaleMult);
  let headFontW = Math.round(headFontH * 0.65);

  const alignFlag = textSettings.recipientAlign === 'left' ? 'L' : 'C';

  const buildSingleZpl = (volText, qtyCopies) => {
    const lines = [
      '^XA',
      '^CI28',
      `^PW${pw}`,
      `^LL${ll}`,
      '^LH0,0'
    ];

    if (header) {
      const yHead = Math.round(ll * 0.08);
      const yRec = Math.round(ll * 0.30);
      const yBot = Math.round(ll * 0.66);
      lines.push(`^FO${marginX},${yHead}^A0N,${headFontH},${headFontW}^FB${usableW},1,0,C,0^FD${header}^FS`);
      lines.push(`^FO${marginX},${yRec}^A0N,${recFontH},${recFontW}^FB${usableW},2,0,${alignFlag},0^FD${recipient}^FS`);
      lines.push(`^FO${marginX},${yBot}^A0N,${botFontH},${botFontW}^FB${usableW},1,0,L,0^FD${destination}^FS`);
      lines.push(`^FO${marginX},${yBot}^A0N,${botFontH},${botFontW}^FB${usableW},1,0,R,0^FD${sanitizeZplText(volText)}^FS`);
    } else {
      const yRec = Math.round(ll * 0.16);
      const yBot = Math.round(ll * 0.58);
      lines.push(`^FO${marginX},${yRec}^A0N,${recFontH},${recFontW}^FB${usableW},2,0,${alignFlag},0^FD${recipient}^FS`);
      lines.push(`^FO${marginX},${yBot}^A0N,${botFontH},${botFontW}^FB${usableW},1,0,L,0^FD${destination}^FS`);
      lines.push(`^FO${marginX},${yBot}^A0N,${botFontH},${botFontW}^FB${usableW},1,0,R,0^FD${sanitizeZplText(volText)}^FS`);
    }

    lines.push(`^PQ${qtyCopies},0,1,Y`);
    lines.push('^XZ');
    return lines.join('\r\n');
  };

  if (data.sequential && data.copies > 1) {
    const blocks = [];
    for (let i = 1; i <= data.copies; i++) {
      blocks.push(buildSingleZpl(formatLabelVolumeText(data.volumes, data.unit, i, true), 1));
    }
    return blocks.join('\r\n');
  }

  return buildSingleZpl(formatLabelVolumeText(data.volumes, data.unit, 1, false), data.copies);
}

function downloadZplLabel() {
  const data = getLabelFormData();
  if (!data.recipient) {
    showToast('Informe o Nome do Destinatário antes de exportar ZPL.', 'error');
    document.getElementById('labelRecipient')?.focus();
    return;
  }
  if (!data.destination) {
    showToast('Informe o Local de Envio antes de exportar ZPL.', 'error');
    document.getElementById('labelDestination')?.focus();
    return;
  }

  const selectedOrderId = Number(document.getElementById('labelOrderSelect')?.value) || 0;
  saveLabelToHistory(data);
  if (selectedOrderId) {
    markOrderLabelGenerated(selectedOrderId, 1);
    const sel = document.getElementById('labelOrderSelect');
    if (sel) sel.value = '';
    document.getElementById('labelOrderClientHint')?.classList.add('hidden');
  }
  const zpl = generateZplCode(data);
  const safeName = data.recipient.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 32) || 'etiqueta';

  const blob = new Blob([zpl], { type: 'text/plain;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `etiqueta_${safeName}.zpl`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast(`Arquivo ZPL gerado para ${data.copies} etiqueta(s).`);
}

// Fechamento automático de dropdowns ao clicar fora
document.addEventListener('click', (e) => {
  const custCombo = document.getElementById('orderCustomerCombobox');
  if (custCombo && !custCombo.contains(e.target)) {
    closeCustomerDropdown();
  }
  const modCombo = document.getElementById('modelSupplierCombobox');
  if (modCombo && !modCombo.contains(e.target)) {
    closeModelSupplierDropdown();
  }
  const linkCombo = document.getElementById('linkSupplierCombobox');
  if (linkCombo && !linkCombo.contains(e.target)) {
    closeLinkSupplierDropdown();
  }
  const modelDrop = document.getElementById('orderItemModelDropdownList');
  if (modelDrop && !modelDrop.classList.contains('hidden')) {
    const clickedCombobox = e.target.closest ? e.target.closest('.item-model-combobox') : null;
    if (!clickedCombobox && !modelDrop.contains(e.target)) {
      closeOrderItemModelDropdown();
    }
  }
  const colorDrop = document.getElementById('orderItemColorDropdownList');
  if (colorDrop && !colorDrop.classList.contains('hidden')) {
    const clickedColorCombobox = e.target.closest ? e.target.closest('.item-color-combobox') : null;
    if (!clickedColorCombobox && !colorDrop.contains(e.target)) {
      closeOrderItemColorDropdown();
    }
  }
});

// ========================================================
// PERFIS DE USUÁRIO (CONFIGURAÇÕES)
// ========================================================
let settingsUsersCache = [];

async function loadSettingsUsers() {
  const container = document.getElementById('settingsUsersList');
  if (!container) return;
  try {
    const res = await fetch('/api/users');
    if (!res.ok) return;
    settingsUsersCache = await res.json();
    state.authProfiles = settingsUsersCache;
    renderSettingsUsersList();
  } catch (err) {
    console.error('Erro ao carregar perfis:', err);
  }
}

function toggleNewUserFormInSettings(forceState) {
  const box = document.getElementById('settingsNewUserBox');
  if (!box) return;
  const shouldShow = forceState !== undefined ? forceState : box.classList.contains('hidden');
  box.classList.toggle('hidden', !shouldShow);
  if (shouldShow) {
    document.getElementById('newProfileDisplayName').value = '';
    document.getElementById('newProfileUsername').value = '';
    document.getElementById('newProfilePassword').value = '';
    document.getElementById('newProfileDisplayName')?.focus();
  }
}

function renderSettingsUsersList() {
  const container = document.getElementById('settingsUsersList');
  if (!container) return;
  if (!settingsUsersCache.length) {
    container.innerHTML = '<p class="text-xs text-slate-400">Nenhum perfil cadastrado.</p>';
    return;
  }

  const activeId = state.currentUser ? Number(state.currentUser.id) : 0;
  container.innerHTML = settingsUsersCache.map(u => {
    const isMe = Number(u.id) === activeId;
    const canDelete = !isMe && settingsUsersCache.length > 1 && Number(u.orders_count || 0) === 0;
    return `
      <div class="p-3 rounded-xl border ${isMe ? 'border-slate-900 bg-slate-50/70' : 'border-slate-200 bg-white'} space-y-2">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2 min-w-0">
            <span class="text-xs font-bold text-slate-900 truncate">${escapeHtml(u.display_name)}</span>
            ${isMe ? '<span class="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-slate-900 text-white">Ativo</span>' : ''}
            <span class="text-[11px] text-slate-500">${Number(u.orders_count || 0)} pedido(s)</span>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <button type="button" onclick="saveUserProfileRow(${u.id})"
              class="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-slate-900 text-white hover:bg-slate-800 transition">
              Salvar
            </button>
            ${canDelete ? `
              <button type="button" onclick="deleteUserProfileRow(${u.id})"
                class="px-2 py-1 rounded-md text-[11px] font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 border border-rose-200 transition">
                Excluir
              </button>
            ` : ''}
          </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <input type="text" id="userEditDisplay_${u.id}" value="${escapeHtml(u.display_name)}" placeholder="Nome exibido"
            class="px-2.5 py-1.5 rounded-md border border-slate-300 bg-white text-xs text-slate-900">
          <input type="text" id="userEditUsername_${u.id}" value="${escapeHtml(u.username)}" placeholder="Usuário login"
            class="px-2.5 py-1.5 rounded-md border border-slate-300 bg-white text-xs font-mono-custom text-slate-900">
          <input type="password" id="userEditPassword_${u.id}" value="" placeholder="Nova senha (deixe vazio p/ manter)"
            class="px-2.5 py-1.5 rounded-md border border-slate-300 bg-white text-xs text-slate-900">
        </div>
      </div>
    `;
  }).join('');
}

async function saveUserProfileRow(userId) {
  const displayName = document.getElementById(`userEditDisplay_${userId}`)?.value.trim() || '';
  const username = document.getElementById(`userEditUsername_${userId}`)?.value.trim() || '';
  const password = document.getElementById(`userEditPassword_${userId}`)?.value || '';

  if (!displayName || !username) {
    showToast('Informe nome e identificador de login.', 'error');
    return;
  }

  try {
    const res = await fetch(`/api/users/${userId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        display_name: displayName,
        username,
        ...(password ? { password } : {})
      })
    });
    const data = await res.json();
    if (!res.ok) {
      showToast(data.error || 'Erro ao atualizar perfil.', 'error');
      return;
    }
    if (state.currentUser && Number(state.currentUser.id) === Number(userId)) {
      state.currentUser.display_name = data.display_name;
      state.currentUser.username = data.username;
      updateHeaderUserBadge();
    }
    showToast('Perfil atualizado com sucesso.');
    await loadSettingsUsers();
  } catch (err) {
    showToast('Erro de conexão ao salvar perfil.', 'error');
  }
}

async function createNewUserProfile() {
  const displayName = document.getElementById('newProfileDisplayName')?.value.trim() || '';
  const username = document.getElementById('newProfileUsername')?.value.trim() || '';
  const password = document.getElementById('newProfilePassword')?.value || '';

  if (!displayName || password.length < 4) {
    showToast('Informe o nome do perfil e uma senha com pelo menos 4 caracteres.', 'error');
    return;
  }

  try {
    const res = await fetch('/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ display_name: displayName, username: username || displayName, password })
    });
    const data = await res.json();
    if (!res.ok) {
      showToast(data.error || 'Erro ao criar perfil.', 'error');
      return;
    }
    showToast(`Perfil "${data.display_name}" criado com sucesso.`);
    toggleNewUserFormInSettings(false);
    await loadSettingsUsers();
  } catch (err) {
    showToast('Erro ao criar perfil.', 'error');
  }
}

async function deleteUserProfileRow(userId) {
  const target = settingsUsersCache.find(u => Number(u.id) === Number(userId));
  const confirmed = await openConfirmModal({
    title: 'Excluir Perfil',
    message: `Deseja remover o perfil "${target?.display_name || userId}"? Esta ação não pode ser desfeita.`,
    confirmText: 'Excluir Perfil',
    danger: true
  });
  if (!confirmed) return;

  try {
    const res = await fetch(`/api/users/${userId}`, { method: 'DELETE' });
    const data = await res.json();
    if (!res.ok) {
      showToast(data.error || 'Erro ao excluir perfil.', 'error');
      return;
    }
    showToast('Perfil excluído.');
    await loadSettingsUsers();
  } catch (err) {
    showToast('Erro ao excluir perfil.', 'error');
  }
}

// ========================================================
// CONTROLE DE ESTOQUE, LEITOR DE CÓDIGO DE BARRAS & CODE 128
// ========================================================
function playScannerBeep(success = true) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(success ? 1180 : 320, ctx.currentTime);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + (success ? 0.11 : 0.22));
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + (success ? 0.12 : 0.24));
    setTimeout(() => { try { ctx.close(); } catch (_) {} }, 350);
  } catch (_) {}
}

async function loadStock(options = {}) {
  try {
    const res = await fetch('/api/stock');
    if (!res.ok) return;
    const data = await res.json();
    state.stockItems = data.items || [];
    state.stockMovements = data.movements || [];
    state.stockSummary = data.summary || {};

    updateStockSummaryUI();
    if (!options.silent || document.getElementById('tab-stock')?.classList.contains('active')) {
      renderStockTable();
      renderStockMovements();
    }
  } catch (err) {
    console.error('Erro ao carregar estoque:', err);
  }
}

function updateStockSummaryUI() {
  const s = state.stockSummary || {};
  const boxes = Number(s.total_boxes || 0);
  const pairs = Number(s.total_pairs || 0);
  const activeCount = (state.stockItems || []).filter(i => Number(i.stock_boxes) > 0).length;

  const badge = document.getElementById('countStockBoxes');
  if (badge) badge.textContent = `${boxes} cx`;

  const elBoxes = document.getElementById('stockKpiBoxes');
  const elPairs = document.getElementById('stockKpiPairs');
  const elActive = document.getElementById('stockKpiActiveItems');
  if (elBoxes) elBoxes.textContent = `${boxes} cx`;
  if (elPairs) elPairs.textContent = `${pairs}`;
  if (elActive) elActive.textContent = `${activeCount}`;

  const autoCheck = document.getElementById('toggleAutoDeductStock');
  if (autoCheck) {
    autoCheck.checked = Boolean(s.auto_deduct_stock_on_dispatch);
  }
}

async function handleToggleAutoDeductStock(enabled) {
  try {
    const res = await fetch('/api/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ auto_deduct_stock_on_dispatch: enabled ? '1' : '0' })
    });
    if (res.ok) {
      if (state.stockSummary) state.stockSummary.auto_deduct_stock_on_dispatch = enabled;
      showToast(
        enabled
          ? 'Baixa automática ativada: pedidos marcados como Despachados descontarão do estoque.'
          : 'Baixa automática desativada.'
      );
    }
  } catch (err) {
    showToast('Erro ao salvar preferência de baixa automática.', 'error');
  }
}

function setStockScanMode(mode) {
  state.stockScanMode = mode === 'saida' ? 'saida' : 'entrada';
  const btnIn = document.getElementById('btnScanModeEntrada');
  const btnOut = document.getElementById('btnScanModeSaida');
  if (btnIn && btnOut) {
    if (state.stockScanMode === 'entrada') {
      btnIn.className = 'px-3.5 py-1.5 rounded-md text-xs font-bold bg-emerald-500 text-white transition';
      btnOut.className = 'px-3.5 py-1.5 rounded-md text-xs font-bold text-slate-300 hover:text-white transition';
    } else {
      btnIn.className = 'px-3.5 py-1.5 rounded-md text-xs font-bold text-slate-300 hover:text-white transition';
      btnOut.className = 'px-3.5 py-1.5 rounded-md text-xs font-bold bg-rose-500 text-white transition';
    }
  }
  const submitBtn = document.querySelector('#formStockScanner button[type="submit"]');
  if (submitBtn) {
    submitBtn.className = state.stockScanMode === 'entrada'
      ? 'flex-1 px-4 py-2.5 rounded-lg text-xs font-bold bg-emerald-500 hover:bg-emerald-600 text-white transition cursor-pointer'
      : 'flex-1 px-4 py-2.5 rounded-lg text-xs font-bold bg-rose-500 hover:bg-rose-600 text-white transition cursor-pointer';
  }
  document.getElementById('stockScannerInput')?.focus();
}

function setStockCategoryFilter(cat) {
  state.stockCategoryFilter = cat;
  document.querySelectorAll('.stock-cat-btn').forEach(btn => {
    const active = btn.dataset.cat === cat;
    btn.className = active
      ? 'stock-cat-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-white transition'
      : 'stock-cat-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 transition';
  });
  renderStockTable();
}

async function handleStockScannerSubmit(e) {
  e.preventDefault();
  const input = document.getElementById('stockScannerInput');
  const qtyInput = document.getElementById('stockScannerQty');
  const statusEl = document.getElementById('stockLastScannedResult');
  const code = String(input?.value || '').trim().toUpperCase();
  const qty = Math.max(1, Number(qtyInput?.value) || 1);

  if (!code) {
    showToast('Bipe ou digite um código de barras.', 'error');
    input?.focus();
    return;
  }

  try {
    const res = await fetch('/api/stock/movements', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        barcode: code,
        movement_type: state.stockScanMode,
        quantity_boxes: qty,
        notes: 'Leitura via leitor de código de barras'
      })
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      playScannerBeep(false);
      if (statusEl) {
        statusEl.innerHTML = `<span class="text-rose-300 font-semibold">${escapeHtml(data.error || 'Código não encontrado')}</span>`;
      }
      showToast(data.error || 'Código não encontrado.', 'error');
      input?.select();
      return;
    }

    playScannerBeep(true);
    const sign = state.stockScanMode === 'entrada' ? `+${qty}` : `-${qty}`;
    if (statusEl) {
      statusEl.innerHTML = `
        <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md ${state.stockScanMode === 'entrada' ? 'bg-emerald-500/20 text-emerald-200' : 'bg-rose-500/20 text-rose-200'} font-semibold">
          ${escapeHtml(data.model_name)} (${escapeHtml(data.color)}) · ${sign} cx · Saldo: ${data.stock_boxes} cx
        </span>
      `;
    }
    showToast(`${data.model_name} (${data.color}): ${sign} cx — Saldo atual: ${data.stock_boxes} cx`);
    if (input) input.value = '';
    if (qtyInput) qtyInput.value = '1';
    await loadStock();

    const keepFocus = document.getElementById('stockKeepScannerFocus')?.checked;
    if (keepFocus && input) {
      input.focus();
    }
  } catch (err) {
    playScannerBeep(false);
    showToast('Erro de comunicação ao registrar leitura.', 'error');
  }
}

async function quickStockAdjust(photoId, delta) {
  try {
    const res = await fetch('/api/stock/movements', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        photo_id: photoId,
        movement_type: delta >= 0 ? 'entrada' : 'saida',
        quantity_boxes: Math.abs(delta),
        notes: 'Ajuste rápido na tabela de estoque'
      })
    });
    const data = await res.json();
    if (!res.ok) {
      showToast(data.error || 'Erro ao movimentar estoque.', 'error');
      return;
    }
    showToast(`${data.model_name} (${data.color}): ${delta >= 0 ? '+' + delta : delta} cx (Saldo: ${data.stock_boxes} cx)`);
    await loadStock();
  } catch (err) {
    showToast('Erro ao atualizar saldo.', 'error');
  }
}

function openStockMovementModal(photoId) {
  const item = state.stockItems.find(i => Number(i.photo_id) === Number(photoId));
  if (!item) return;
  document.getElementById('stockMovPhotoId').value = String(photoId);
  document.getElementById('stockMovModalProduct').textContent = `${item.model_name} · ${item.color} (Saldo atual: ${item.stock_boxes} cx)`;
  document.getElementById('stockMovType').value = 'entrada';
  document.getElementById('stockMovQty').value = '1';
  document.getElementById('stockMovNotes').value = '';
  openModal('modalStockMovement');
}

async function handleStockMovementModalSubmit(e) {
  e.preventDefault();
  const form = e.currentTarget || e.target;
  if (!validateFormFields(form)) return;
  const photoId = Number(document.getElementById('stockMovPhotoId')?.value);
  const movementType = document.getElementById('stockMovType')?.value || 'entrada';
  const qty = Number(document.getElementById('stockMovQty')?.value);
  const notes = document.getElementById('stockMovNotes')?.value.trim() || '';

  await withFormSubmitLock(form, async () => {
    try {
      const res = await fetch('/api/stock/movements', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ photo_id: photoId, movement_type: movementType, quantity_boxes: qty, notes })
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || 'Erro ao movimentar estoque.', 'error');
        return;
      }
      showToast(`Estoque atualizado: ${data.model_name} (${data.color}) agora tem ${data.stock_boxes} cx.`);
      closeModal('modalStockMovement');
      await loadStock();
    } catch (err) {
      showToast('Erro de conexão.', 'error');
    }
  });
}

function renderStockTable() {
  const tbody = document.getElementById('stockItemsTableBody');
  if (!tbody) return;

  const search = String(document.getElementById('stockSearchInput')?.value || '').trim().toLowerCase();
  const catFilter = state.stockCategoryFilter || 'todos';

  const inStockOnly = (state.stockItems || []).filter(item => Number(item.stock_boxes) > 0);
  const filtered = inStockOnly.filter(item => {
    if (catFilter !== 'todos' && item.category !== catFilter) return false;
    if (search) {
      const hay = `${item.model_name} ${item.brand || ''} ${item.color || ''} ${item.barcode || ''}`.toLowerCase();
      if (!hay.includes(search)) return false;
    }
    return true;
  });

  if (!filtered.length) {
    const emptyMsg = inStockOnly.length === 0
      ? 'Nenhuma caixa em estoque no momento. Bipe uma etiqueta acima ou clique em <strong>Entrada / Saída Manual</strong> para lançar.'
      : 'Nenhum produto em estoque corresponde ao filtro aplicado.';
    tbody.innerHTML = `
      <tr>
        <td colspan="5" class="py-10 px-4 text-center text-xs text-slate-500">${emptyMsg}</td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = filtered.map(item => {
    const qty = Number(item.stock_boxes) || 0;
    const pairs = qty * (Number(item.pairs_per_grade) || 12);
    const cutLabel = item.cut_type === 'alta' ? 'Cano Alto' : 'Baixa';
    return `
      <tr class="hover:bg-slate-50/70 transition">
        <td class="py-3 px-4">
          <div class="flex items-center gap-3 min-w-[200px]">
            <img src="${escapeHtml(item.url || '/assets/sneaker-default.svg')}" alt="${escapeHtml(item.color)}"
              onclick="openImageLightbox('${escapeHtml(item.url || '/assets/sneaker-default.svg')}', '${escapeHtml(item.model_name)}', '${escapeHtml(item.color)}')"
              class="w-11 h-11 rounded-lg object-cover border border-slate-200 bg-slate-50 shrink-0 cursor-zoom-in">
            <div class="min-w-0">
              <div class="text-sm font-bold text-slate-900 truncate">${escapeHtml(item.model_name)}</div>
              <div class="text-xs text-slate-600 truncate">${escapeHtml(item.color)} · <span class="text-slate-400">${cutLabel}</span></div>
            </div>
          </div>
        </td>
        <td class="py-3 px-3">
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 font-mono-custom text-xs font-bold text-slate-800">
            ${escapeHtml(item.barcode)}
          </span>
        </td>
        <td class="py-3 px-3 text-center text-xs text-slate-600 tabular-nums">
          ${Number(item.pairs_per_grade) || 12} pares/cx
        </td>
        <td class="py-3 px-3 text-center">
          <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold border tabular-nums bg-emerald-50 text-emerald-700 border-emerald-200">
            ${qty} cx
          </span>
          <div class="text-[10px] text-slate-400 tabular-nums mt-0.5">${pairs} pares</div>
        </td>
        <td class="py-3 px-4 text-right">
          <div class="inline-flex items-center justify-end gap-1.5 flex-wrap">
            <button type="button" onclick="quickStockAdjust(${item.photo_id}, -1)"
              class="w-7 h-7 rounded-md border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 text-xs font-bold transition"
              data-tooltip="Dar saída de 1 caixa">-1</button>
            <button type="button" onclick="quickStockAdjust(${item.photo_id}, 1)"
              class="w-7 h-7 rounded-md border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-xs font-bold transition"
              data-tooltip="Dar entrada de 1 caixa">+1</button>
            <button type="button" onclick="openStockMovementModal(${item.photo_id})"
              class="px-2.5 py-1.5 rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 text-xs font-semibold transition">
              Movimentar
            </button>
            <button type="button" onclick="openBoxBarcodeLabelModal(${item.photo_id})"
              class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-slate-900 text-white hover:bg-slate-800 text-xs font-semibold transition"
              data-tooltip="Gerar e imprimir etiqueta de código de barras para colar na caixa">
              ${ICONS.printer}
              <span>Etiqueta Caixa</span>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

// ========================================================
// ENTRADA / SAÍDA MANUAL & GERADOR DISCRETO DE ETIQUETAS
// ========================================================
function openManualStockEntryModal() {
  document.getElementById('manualStockModelSearch').value = '';
  document.getElementById('manualStockType').value = 'entrada';
  document.getElementById('manualStockQty').value = '1';
  document.getElementById('manualStockNotes').value = '';
  populateManualStockModelSelect();
  openModal('modalManualStockEntry');
}

function populateManualStockModelSelect() {
  const search = String(document.getElementById('manualStockModelSearch')?.value || '').trim().toLowerCase();
  const sel = document.getElementById('manualStockModelSelect');
  if (!sel) return;

  const groupedModels = [];
  const seen = new Set();
  (state.stockItems || []).forEach(item => {
    if (!seen.has(item.model_id)) {
      seen.add(item.model_id);
      groupedModels.push({ model_id: item.model_id, model_name: item.model_name, brand: item.brand || '' });
    }
  });
  groupedModels.sort((a, b) => a.model_name.localeCompare(b.model_name));

  const filtered = search
    ? groupedModels.filter(m => `${m.model_name} ${m.brand}`.toLowerCase().includes(search))
    : groupedModels;

  if (!filtered.length) {
    sel.innerHTML = '<option value="">Nenhum modelo encontrado</option>';
    onManualStockModelChange();
    return;
  }

  sel.innerHTML = filtered.map(m => `<option value="${m.model_id}">${escapeHtml(m.model_name)}</option>`).join('');
  onManualStockModelChange();
}

function onManualStockModelChange() {
  const modelId = Number(document.getElementById('manualStockModelSelect')?.value) || 0;
  const varSel = document.getElementById('manualStockVariationSelect');
  if (!varSel) return;

  const vars = (state.stockItems || []).filter(i => Number(i.model_id) === modelId);
  if (!vars.length) {
    varSel.innerHTML = '<option value="">Nenhuma cor cadastrada neste modelo</option>';
    return;
  }

  varSel.innerHTML = vars.map(v => {
    const cut = v.cut_type === 'alta' ? 'Cano Alto' : 'Baixa';
    return `<option value="${v.photo_id}">${escapeHtml(v.color)} (${cut}) · Estoque atual: ${v.stock_boxes} cx · ${escapeHtml(v.barcode)}</option>`;
  }).join('');
}

async function handleManualStockEntrySubmit(e) {
  e.preventDefault();
  const form = e.currentTarget || e.target;
  if (!validateFormFields(form)) return;

  const photoId = Number(document.getElementById('manualStockVariationSelect')?.value);
  const movementType = document.getElementById('manualStockType')?.value || 'entrada';
  const qty = Number(document.getElementById('manualStockQty')?.value);
  const notes = document.getElementById('manualStockNotes')?.value.trim() || 'Lançamento manual';

  if (!photoId) {
    showToast('Selecione um modelo e uma cor válidos.', 'error');
    return;
  }

  await withFormSubmitLock(form, async () => {
    try {
      const res = await fetch('/api/stock/movements', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ photo_id: photoId, movement_type: movementType, quantity_boxes: qty, notes })
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || 'Erro ao movimentar estoque.', 'error');
        return;
      }
      showToast(`Estoque atualizado: ${data.model_name} (${data.color}) · ${data.stock_boxes} cx.`);
      closeModal('modalManualStockEntry');
      await loadStock();
    } catch {
      showToast('Erro de conexão.', 'error');
    }
  });
}

function openStockLabelGeneratorModal() {
  const searchEl = document.getElementById('labelGenSearchInput');
  const modelSel = document.getElementById('labelGenModelSelect');
  if (searchEl) searchEl.value = '';
  if (modelSel) {
    const modelsMap = new Map();
    (state.stockItems || []).forEach(i => {
      if (!modelsMap.has(i.model_id)) modelsMap.set(i.model_id, i.model_name);
    });
    const opts = Array.from(modelsMap.entries())
      .sort((a, b) => a[1].localeCompare(b[1]))
      .map(([id, name]) => `<option value="${id}">${escapeHtml(name)}</option>`);
    modelSel.innerHTML = `<option value="">-- Escolha um modelo --</option>${opts.join('')}`;
  }
  renderStockLabelGeneratorResults();
  openModal('modalGenerateStockLabels');
}

function renderStockLabelGeneratorResults() {
  const container = document.getElementById('labelGenResultsContainer');
  if (!container) return;

  const search = String(document.getElementById('labelGenSearchInput')?.value || '').trim().toLowerCase();
  const modelId = Number(document.getElementById('labelGenModelSelect')?.value) || 0;

  if (!search && !modelId) {
    container.innerHTML = `
      <div class="p-8 text-center text-xs text-slate-500">
        Digite o nome/código do produto ou selecione um modelo acima para gerar os códigos e imprimir as etiquetas das caixas.
      </div>
    `;
    return;
  }

  const matches = (state.stockItems || []).filter(item => {
    if (modelId && Number(item.model_id) !== modelId) return false;
    if (search) {
      const hay = `${item.model_name} ${item.brand || ''} ${item.color || ''} ${item.barcode || ''}`.toLowerCase();
      if (!hay.includes(search)) return false;
    }
    return true;
  }).slice(0, 30);

  if (!matches.length) {
    container.innerHTML = '<div class="p-6 text-center text-xs text-slate-500">Nenhuma variação encontrada para esta busca.</div>';
    return;
  }

  container.innerHTML = matches.map(item => {
    const cut = item.cut_type === 'alta' ? 'Cano Alto' : 'Baixa';
    return `
      <div class="px-4 py-2.5 bg-white flex items-center justify-between gap-3">
        <div class="flex items-center gap-3 min-w-0">
          <img src="${escapeHtml(item.url || '/assets/sneaker-default.svg')}" alt="${escapeHtml(item.color)}"
            class="w-10 h-10 rounded-lg object-cover border border-slate-200 bg-slate-50 shrink-0">
          <div class="min-w-0">
            <div class="text-xs font-bold text-slate-900 truncate">${escapeHtml(item.model_name)} · ${escapeHtml(item.color)}</div>
            <div class="text-[11px] text-slate-500">${cut} · Código: <span class="font-mono-custom font-bold text-slate-800">${escapeHtml(item.barcode)}</span></div>
          </div>
        </div>
        <button type="button" onclick="openBoxBarcodeLabelModal(${item.photo_id})"
          class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 text-white hover:bg-slate-800 text-xs font-semibold shrink-0 transition">
          ${ICONS.printer}
          <span>Etiqueta Caixa</span>
        </button>
      </div>
    `;
  }).join('');
}

function renderStockMovements() {
  const container = document.getElementById('stockMovementsList');
  if (!container) return;
  const list = state.stockMovements || [];
  if (!list.length) {
    container.innerHTML = '<div class="p-4 text-center text-xs text-slate-400">Nenhuma movimentação registrada ainda.</div>';
    return;
  }

  container.innerHTML = list.map(m => {
    const isIn = m.movement_type === 'entrada';
    const isAdj = m.movement_type === 'ajuste';
    const badgeClass = isIn
      ? 'bg-emerald-100 text-emerald-800'
      : (isAdj ? 'bg-slate-200 text-slate-800' : 'bg-rose-100 text-rose-800');
    const actionLabel = isIn
      ? `+${m.quantity_boxes} cx`
      : (isAdj ? `Ajuste: ${m.balance_after} cx` : `-${m.quantity_boxes} cx`);

    return `
      <div class="px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="px-2 py-0.5 rounded font-bold tabular-nums shrink-0 ${badgeClass}">${actionLabel}</span>
          <div class="min-w-0">
            <span class="font-semibold text-slate-900">${escapeHtml(m.model_name || 'Produto')}</span>
            <span class="text-slate-600">(${escapeHtml(m.color || '-')})</span>
            ${m.barcode ? `<span class="ml-1 font-mono-custom text-[10px] text-slate-400">${escapeHtml(m.barcode)}</span>` : ''}
            ${m.notes ? `<div class="text-[11px] text-slate-500 truncate">${escapeHtml(m.notes)}</div>` : ''}
          </div>
        </div>
        <div class="flex items-center gap-3 text-[11px] text-slate-500 shrink-0">
          <span>Saldo: <strong class="text-slate-800">${m.balance_after} cx</strong></span>
          ${m.user_name ? `<span>· ${escapeHtml(m.user_name)}</span>` : ''}
          <span>· ${escapeHtml(String(m.created_at || '').slice(0, 16))}</span>
        </div>
      </div>
    `;
  }).join('');
}

// ========================================================
// GERADOR CODE 128B (PURO JS PARA ETIQUETAS DE CAIXA)
// ========================================================
const CODE128_PATTERNS = [
  '212222','222122','222221','121223','121322','131222','122213','122312','132212','221213',
  '221312','231212','112232','122132','122231','113222','123122','123221','223211','221132',
  '221231','213212','223112','312131','311222','321122','321221','312212','322112','322211',
  '212123','212321','232121','111323','131123','131321','112313','132113','132311','211313',
  '231113','231311','112133','112331','132131','113123','113321','133121','313121','211331',
  '231131','213113','213311','213131','311123','311321','331121','312113','312311','332111',
  '314111','221411','431111','111224','111422','121124','121421','141122','141221','112214',
  '112412','122114','122411','142112','142211','241211','221114','413111','241112','134111',
  '111242','121142','121241','114212','124112','124211','411212','421112','421211','212141',
  '214121','412121','111143','111341','131141','114113','114311','411113','411311','113141',
  '114131','311141','411131','211412','211214','211232','2331112'
];

function encodeCode128B(text) {
  const clean = String(text || '')
    .trim()
    .split('')
    .filter(ch => {
      const c = ch.charCodeAt(0);
      return c >= 32 && c <= 126;
    })
    .join('') || 'SF000001';

  const codes = [104]; // Start Code B
  let checksum = 104;
  for (let i = 0; i < clean.length; i++) {
    const val = clean.charCodeAt(i) - 32;
    codes.push(val);
    checksum += val * (i + 1);
  }
  codes.push(checksum % 103);
  codes.push(106); // Stop

  const widths = codes.map(c => CODE128_PATTERNS[c]).join('');
  return { text: clean, widths };
}

function renderCode128Svg(text, heightPx = 56, barWidthPx = 2) {
  const { widths } = encodeCode128B(text);
  let x = 10; // Quiet zone left
  const rects = [];
  for (let i = 0; i < widths.length; i++) {
    const w = Number(widths[i]) * barWidthPx;
    if (i % 2 === 0) {
      rects.push(`<rect x="${x}" y="0" width="${w}" height="${heightPx}" fill="#000000" />`);
    }
    x += w;
  }
  const totalWidth = x + 10; // Quiet zone right
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalWidth} ${heightPx}" class="max-w-full h-14" preserveAspectRatio="xMidYMid meet" shape-rendering="crispEdges">${rects.join('')}</svg>`;
}

function openBoxBarcodeLabelModal(photoId) {
  const item = state.stockItems.find(i => Number(i.photo_id) === Number(photoId));
  if (!item) return;
  state.activeBoxLabelItem = item;
  document.getElementById('boxLabelBarcodeInput').value = item.barcode || '';
  document.getElementById('boxLabelCopiesInput').value = '1';
  updateBoxBarcodeLabelPreview();
  openModal('modalBoxBarcodeLabel');
}

function updateBoxBarcodeLabelPreview() {
  const item = state.activeBoxLabelItem;
  if (!item) return;
  const rawCode = document.getElementById('boxLabelBarcodeInput')?.value || item.barcode || 'SF000001';
  const encoded = encodeCode128B(rawCode.toUpperCase());
  const cutText = item.cut_type === 'alta' ? 'Cano Alto' : 'Baixa';

  const modelEl = document.getElementById('boxPreviewModelName');
  const metaEl = document.getElementById('boxPreviewMeta');
  const svgWrap = document.getElementById('boxPreviewBarcodeSvgWrap');
  const textEl = document.getElementById('boxPreviewBarcodeText');
  const paperEl = document.getElementById('boxBarcodeLabelPreviewPaper');

  if (modelEl) modelEl.textContent = item.model_name;
  if (metaEl) metaEl.textContent = `${item.color} · ${cutText} · ${Number(item.pairs_per_grade) || 12} pares`;
  if (svgWrap) svgWrap.innerHTML = renderCode128Svg(encoded.text, 54, 2);
  if (textEl) textEl.textContent = encoded.text;

  if (paperEl) {
    const preset = document.getElementById('boxLabelSizePreset')?.value || '100x50';
    const [wMm, hMm] = preset.split('x').map(Number);
    const scale = 3.2;
    paperEl.style.width = `${Math.max(220, Math.round(wMm * scale))}px`;
    paperEl.style.minHeight = `${Math.max(115, Math.round(hMm * scale))}px`;
  }
}

async function saveBoxBarcodeCodeFromModal() {
  const item = state.activeBoxLabelItem;
  if (!item) return;
  const nextCode = String(document.getElementById('boxLabelBarcodeInput')?.value || '').trim().toUpperCase();
  if (!nextCode) {
    showToast('Digite um código de barras válido.', 'error');
    return;
  }
  try {
    const res = await fetch(`/api/stock/barcode/${item.photo_id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ barcode: nextCode })
    });
    const data = await res.json();
    if (!res.ok) {
      showToast(data.error || 'Erro ao salvar código de barras.', 'error');
      return;
    }
    item.barcode = data.barcode;
    document.getElementById('boxLabelBarcodeInput').value = data.barcode;
    updateBoxBarcodeLabelPreview();
    showToast(`Código ${data.barcode} salvo para ${item.model_name} (${item.color}).`);
    await loadStock();
  } catch (err) {
    showToast('Erro de comunicação ao salvar código.', 'error');
  }
}

function printBoxBarcodeLabels() {
  const item = state.activeBoxLabelItem;
  if (!item) return;
  const preset = document.getElementById('boxLabelSizePreset')?.value || '100x50';
  const [wMm, hMm] = preset.split('x').map(Number);
  const copies = Math.max(1, Math.min(200, Number(document.getElementById('boxLabelCopiesInput')?.value) || 1));
  const rawCode = String(document.getElementById('boxLabelBarcodeInput')?.value || item.barcode || 'SF000001').trim().toUpperCase();
  const { text } = encodeCode128B(rawCode);
  const svgMarkup = renderCode128Svg(text, hMm <= 35 ? 36 : 52, 2);
  const cutText = item.cut_type === 'alta' ? 'CANO ALTO' : 'BAIXA';

  const pages = [];
  for (let i = 0; i < copies; i++) {
    pages.push(`
      <div class="sticker">
        <div class="head">
          <div class="title">${escapeHtml(item.model_name)}</div>
          <div class="meta">${escapeHtml(item.color)} · ${cutText} · ${Number(item.pairs_per_grade) || 12}P</div>
        </div>
        <div class="barcode-box">${svgMarkup}</div>
        <div class="code-text">${escapeHtml(text)}</div>
      </div>
    `);
  }

  const win = window.open('', '_blank', 'width=560,height=480');
  if (!win) {
    showToast('Permita pop-ups para imprimir etiquetas térmicas.', 'error');
    return;
  }

  win.document.write(`<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Etiqueta Caixa · ${escapeHtml(text)}</title>
  <style>
    @page { size: ${wMm}mm ${hMm}mm; margin: 0; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: Arial, Helvetica, sans-serif; color: #000; background: #fff; }
    .sticker {
      width: ${wMm}mm;
      height: ${hMm}mm;
      padding: 2.5mm 3mm;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: center;
      text-align: center;
      page-break-after: always;
      overflow: hidden;
    }
    .sticker:last-child { page-break-after: auto; }
    .head { width: 100%; border-bottom: 0.3mm solid #000; padding-bottom: 1mm; }
    .title { font-size: ${hMm <= 35 ? '9pt' : '11pt'}; font-weight: 800; text-transform: uppercase; line-height: 1.1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .meta { font-size: ${hMm <= 35 ? '7pt' : '8pt'}; font-weight: 700; text-transform: uppercase; margin-top: 0.6mm; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .barcode-box { width: 100%; flex: 1; display: flex; align-items: center; justify-content: center; padding: 1mm 0; }
    .barcode-box svg { max-width: 100%; max-height: ${hMm <= 35 ? '11mm' : '17mm'}; width: auto; height: auto; }
    .code-text { font-family: "Courier New", monospace; font-size: ${hMm <= 35 ? '8pt' : '9.5pt'}; font-weight: 700; letter-spacing: 1.5px; }
  </style>
</head>
<body>${pages.join('')}</body>
</html>`);
  win.document.close();
  win.focus();
  setTimeout(() => { win.print(); }, 250);
}

function downloadBoxBarcodeZpl() {
  const item = state.activeBoxLabelItem;
  if (!item) return;
  const preset = document.getElementById('boxLabelSizePreset')?.value || '100x50';
  const [wMm, hMm] = preset.split('x').map(Number);
  const copies = Math.max(1, Math.min(200, Number(document.getElementById('boxLabelCopiesInput')?.value) || 1));
  const rawCode = String(document.getElementById('boxLabelBarcodeInput')?.value || item.barcode || 'SF000001').trim().toUpperCase();
  const { text } = encodeCode128B(rawCode);
  const pw = Math.round(wMm * 8);
  const ll = Math.round(hMm * 8);
  const usableW = Math.max(160, pw - 40);
  const cutText = item.cut_type === 'alta' ? 'CANO ALTO' : 'BAIXA';
  const metaLine = `${sanitizeZplText(item.color)} - ${cutText} - ${Number(item.pairs_per_grade) || 12}P`;
  const barH = Math.max(55, Math.round(ll * 0.34));

  const zpl = [
    '^XA',
    '^CI28',
    `^PW${pw}`,
    `^LL${ll}`,
    '^LH0,0',
    `^FO20,${Math.round(ll * 0.08)}^A0N,${Math.round(ll * 0.11)},${Math.round(ll * 0.11)}^FB${usableW},1,0,C,0^FD${sanitizeZplText(item.model_name.toUpperCase())}^FS`,
    `^FO20,${Math.round(ll * 0.23)}^A0N,${Math.round(ll * 0.08)},${Math.round(ll * 0.08)}^FB${usableW},1,0,C,0^FD${metaLine}^FS`,
    `^BY2,2,${barH}`,
    `^FO${Math.max(24, Math.round(pw * 0.15))},${Math.round(ll * 0.38)}^BCN,${barH},Y,N,N^FD${text}^FS`,
    `^PQ${copies},0,1,Y`,
    '^XZ'
  ].join('\r\n');

  const blob = new Blob([zpl], { type: 'text/plain;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `caixa_${text.toLowerCase()}.zpl`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast(`ZPL de código de barras gerado para ${copies} etiqueta(s).`);
}
