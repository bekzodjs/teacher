@echo off
chcp 65001 >nul
title Login va parolni almashtirish
cd /d "%~dp0"
call npm run admin
pause
