@echo off
cd /d "%~dp0"
where npm >nul 2>nul || (echo Bitte zuerst Node.js LTS installieren: https://nodejs.org & pause & exit /b 1)
call npm install || (echo Installation fehlgeschlagen. & pause & exit /b 1)
call npm run build:win || (echo Build fehlgeschlagen. & pause & exit /b 1)
echo Fertig. Die EXE-Dateien liegen im Ordner dist.
explorer dist
pause
