@echo off
setlocal enabledelayedexpansion
title MindLMS Launcher

:: Ensure we are in the directory where this batch file is located
cd /d "%~dp0"

echo =======================================================
echo          MindLMS - Cognitive Learning Platform
echo =======================================================
echo.

:: 1. Check if user opened the batch file directly inside an unextracted ZIP
if not exist "package.json" (
    color 0c
    echo ============================================================
    echo [ERROR] YOU HAVE NOT EXTRACTED THE ZIP FILE!
    echo ============================================================
    echo.
    echo Windows is running this file from inside a temporary ZIP folder.
    echo MindLMS cannot run until the files are extracted.
    echo.
    echo HOW TO FIX THIS IN 10 SECONDS:
    echo 1. Close this window.
    echo 2. Go to your Downloads folder and find the .zip file.
    echo 3. Right-click the .zip file and click "Extract All..."
    echo 4. Open the NEW extracted folder and double-click start-windows.bat again.
    echo.
    echo ============================================================
    pause
    exit /b 1
)

:: 2. Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    color 0c
    echo ============================================================
    echo [ERROR] Node.js is NOT installed on this computer!
    echo ============================================================
    echo.
    echo MindLMS requires Node.js to run locally.
    echo.
    echo Opening https://nodejs.org in your browser right now...
    start https://nodejs.org/
    echo.
    echo Steps:
    echo 1. Download the LTS version installer from the webpage that just opened.
    echo 2. Run the installer and click "Next" until it finishes.
    echo 3. Once installed, double-click start-windows.bat again!
    echo.
    echo ============================================================
    pause
    exit /b 1
)

echo [1/3] Node.js detected:
node -v
echo.

:: 3. Check if node_modules exists, otherwise install dependencies
if not exist "node_modules\" (
    echo [2/3] First-time setup: Installing required libraries...
    echo (This takes about 1-2 minutes depending on internet speed. Please wait...)
    echo.
    call npm install
    if !errorlevel! neq 0 (
        color 0c
        echo.
        echo [ERROR] Failed to download libraries. Check your internet connection and try again.
        pause
        exit /b 1
    )
    echo.
    echo [OK] Libraries installed successfully!
    echo.
) else (
    echo [2/3] Project libraries are already installed.
    echo.
)

:: 4. Start the server and open browser
echo [3/3] Starting MindLMS local server...
echo.
echo ============================================================
echo   MINDLMS IS RUNNING!
echo   Opening: http://localhost:3000 in your browser...
echo.
echo   NOTE: KEEP THIS WINDOW OPEN while using MindLMS.
echo   To stop the application later, simply close this window.
echo ============================================================
echo.

:: Open browser
start http://localhost:3000

:: Run dev server
call npm run dev

:: If server stops, pause so window does not disappear
echo.
echo Server stopped.
pause
