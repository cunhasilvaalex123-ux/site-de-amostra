@echo off
chcp 65001 >nul
title Prospector
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 if exist "%ProgramFiles%\nodejs\node.exe" set "PATH=%ProgramFiles%\nodejs;%PATH%"
where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo   O Node.js nao esta instalado.
  echo   Vou abrir o site: baixe a versao LTS, instale e depois clique de novo neste arquivo.
  echo.
  start "" https://nodejs.org
  pause
  exit /b
)
set OPEN_BROWSER=1
node server.js
if errorlevel 1 pause
