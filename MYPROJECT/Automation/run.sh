#!/bin/bash

DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$DIR" || exit 1

# Check node
if ! command -v node &> /dev/null
then
    echo "❌ Node.js not installed"
    exit 1
fi

# Install deps if missing
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

node wifi.js
read -p "Press Enter to close..."
    