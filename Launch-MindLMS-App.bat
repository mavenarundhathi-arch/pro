@echo off
title Launching MindLMS Standalone App...
cd /d "%~dp0"

echo ========================================================
echo        MindLMS - Standalone Desktop Application
echo ========================================================
echo.
echo Launching MindLMS directly on your PC...
echo No Node.js or internet connection required!
echo.

if exist "MindLMS-Standalone-App.html" (
    start "" "%~dp0MindLMS-Standalone-App.html"
    echo [OK] MindLMS opened successfully in your browser!
) else (
    echo [ERROR] MindLMS-Standalone-App.html not found!
    echo Please make sure you extracted the full zip folder.
    pause
)
