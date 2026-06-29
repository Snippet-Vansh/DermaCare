@echo off
cd /d "C:\Users\LOQ\DermaCare"
echo Starting Backend Server...
start "DermaCare-Server" cmd /c node server/index.js
timeout /t 2 /nobreak >nul
echo Starting Frontend Server...
start "DermaCare-Frontend" cmd /c npx vite --host
echo DermaCare is running!
echo Frontend: http://localhost:5173
echo Backend:  http://localhost:5000
pause
