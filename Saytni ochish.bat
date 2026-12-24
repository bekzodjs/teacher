@echo off
chcp 65001 >nul
title Bekzod sayti
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js topilmadi. https://nodejs.org dan ornating.
  pause
  exit /b
)
node saytni-ochish.mjs
if errorlevel 1 pause
