@echo off
chcp 65001 >nul
title Zaxira nusxadan tiklash
cd /d "%~dp0"
call npm run restore
pause
