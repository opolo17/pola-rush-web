@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul || (echo Install Node.js 24 first. & pause & exit /b 1)
if not exist "node_modules\next\dist\bin\next" call npm.cmd ci
if errorlevel 1 goto fail
if not exist ".next\BUILD_ID" call node node_modules\next\dist\bin\next build --webpack
if errorlevel 1 goto fail
node scripts\practice.mjs
if errorlevel 1 goto fail
exit /b 0
:fail
echo Failed to start the practice site.
pause
exit /b 1
