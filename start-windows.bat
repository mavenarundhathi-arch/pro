@echo off
title MindLMS - Launching Local Application
color 0b

echo =======================================================
echo          MindLMS - Cognitive Learning Platform
echo =======================================================
echo.

:: Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    color 0c
    echo [ERROR] Node.js is NOT installed on this computer!
    echo.
    echo MindLMS is a modern React/TypeScript application.
    echo It requires Node.js (v18 or newer) to run locally.
    echo.
    echo Opening Node.js download page in your browser...
    start https://nodejs.org/
    echo.
    echo 1. Download and install the "LTS" version of Node.js.
    echo 2. After installation completes, double-click this file again!
    echo.
    pause
    exit /b
)

echo [OK] Node.js detected:
node -v
echo.

:: Check if node_modules exists
if not exist "node_modules\" (
    echo [SETUP] Installing required dependencies (first-time setup, takes ~1 minute)...
    call npm install
    if %errorlevel% neq 0 (
        color 0c
        echo [ERROR] Failed to install dependencies. Please ensure you have internet access.
        pause
        exit /b
    )
    echo [OK] Dependencies installed successfully!
    echo.
)

echo [LAUNCH] Starting MindLMS local server...
echo.
echo Your default web browser will open at http://localhost:3000
echo (Keep this terminal window open while using MindLMS)
echo.

:: Open browser after 3 seconds in background
start "" timeout /t 3 /nobreak >nul & start http://localhost:3000

:: Run the Vite development server
call npm run dev

pause
