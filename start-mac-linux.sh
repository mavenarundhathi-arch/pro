#!/usr/bin/env bash

echo "======================================================="
echo "         MindLMS - Cognitive Learning Platform         "
echo "======================================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "[ERROR] Node.js is NOT installed on this computer!"
    echo "Please download and install Node.js (LTS version) from: https://nodejs.org/"
    exit 1
fi

echo "[OK] Node.js detected: $(node -v)"
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "[SETUP] Installing required dependencies (first-time setup)..."
    npm install
    if [ $? -ne 0 ]; then
        echo "[ERROR] Failed to install dependencies."
        exit 1
    fi
    echo "[OK] Dependencies installed successfully!"
    echo ""
fi

echo "[LAUNCH] Starting MindLMS local server on http://localhost:3000..."
echo "(Keep this terminal window open while using MindLMS)"
echo ""

# Open browser depending on OS
if [[ "$OSTYPE" == "darwin"* ]]; then
    (sleep 2 && open "http://localhost:3000") &
elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
    (sleep 2 && xdg-open "http://localhost:3000" 2>/dev/null) &
fi

npm run dev
