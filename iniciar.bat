@echo off
title SneakerFlow - Sistema de Gestao de Calcados
echo ========================================================
echo   Iniciando SneakerFlow - Gestao de Calcados e Despacho
echo ========================================================
echo.
cd /d "%~dp0"

set "CF_EXE=cloudflared"
where cloudflared >nul 2>nul
if errorlevel 1 (
  if exist "C:\Program Files (x86)\cloudflared\cloudflared.exe" set "CF_EXE=C:\Program Files (x86)\cloudflared\cloudflared.exe"
  if exist "C:\Program Files\cloudflared\cloudflared.exe" set "CF_EXE=C:\Program Files\cloudflared\cloudflared.exe"
)

if exist "%USERPROFILE%\.cloudflared\config.yml" (
  echo Ligando o link fixo de acesso remoto [tunel sneakerflow]...
  start "SneakerFlow - Link Remoto" /min "%CF_EXE%" tunnel run sneakerflow
) else (
  echo Link fixo ainda nao configurado. Apenas acesso local sera iniciado.
)

echo.
echo Abrindo o navegador em http://localhost:3000...
start http://localhost:3000
echo.
echo Iniciando servidor Node.js... (nao feche esta janela)
node server.js
pause
