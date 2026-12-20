@echo off
title Instalando o Prospector
echo.
echo   Instalando o Prospector... aguarde.
echo.
set "ORIGEM=%~dp0prospector"
set "DESTINO=%LOCALAPPDATA%\Prospector"

if not exist "%ORIGEM%\server.js" (
  echo   ERRO: nao achei a pasta prospector ao lado deste arquivo.
  echo   Use o "Extract All" no ZIP antes de abrir este instalador.
  pause
  exit /b
)

rem 1) Copia o programa (mantem buscas salvas e configuracoes antigas)
robocopy "%ORIGEM%" "%DESTINO%" /E /XD data /XF .env /NFL /NDL /NJH /NJS /NP >nul
if errorlevel 8 (
  echo   ERRO ao copiar os arquivos.
  pause
  exit /b
)
echo   [1/3] Programa copiado.

rem 2) Instala o Node.js se faltar
where node >nul 2>nul
if errorlevel 1 if not exist "%ProgramFiles%\nodejs\node.exe" (
  echo   [2/3] Instalando o Node.js - pode demorar uns minutos...
  where winget >nul 2>nul
  if errorlevel 1 (
    echo.
    echo   Nao consegui instalar o Node.js sozinho.
    echo   Vou abrir o site: clique no botao LTS, instale, e depois abra este instalador de novo.
    start "" https://nodejs.org
    pause
    exit /b
  )
  winget install -e --id OpenJS.NodeJS.LTS --accept-source-agreements --accept-package-agreements --silent
)
echo   [2/3] Node.js pronto.

rem 3) Cria o icone na Area de Trabalho e no Menu Iniciar
powershell -NoProfile -ExecutionPolicy Bypass -File "%DESTINO%\criar-atalho.ps1"
echo   [3/3] Icone criado.

rem Abre o Prospector
start "" /min "%DESTINO%\INICIAR-PROSPECTOR.bat"
echo.
echo   PRONTO! O Prospector vai abrir no navegador.
echo   O icone da lupa verde esta na sua Area de Trabalho.
echo.
pause
