@echo off
title Criar atalho do Prospector
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0criar-atalho.ps1"
pause
