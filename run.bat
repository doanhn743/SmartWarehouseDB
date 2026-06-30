@echo off

start "Install & Run Backend" cmd /k "cd /d %~dp0backend && npm install && node src/server.js"
start "Install & Run Frontend" cmd /k "cd /d %~dp0frontend && npm install && npm run dev"

exit