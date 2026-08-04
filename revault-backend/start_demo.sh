#!/bin/bash

echo "🔐 Starting ReVault Backend Demo"
echo "================================="

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is required but not installed."
    exit 1
fi

# Check if pip is installed
if ! command -v pip3 &> /dev/null; then
    echo "❌ pip3 is required but not installed."
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
pip3 install -r requirements.txt

# Create necessary directories
mkdir -p keys
mkdir -p uploads
mkdir -p logs

# Setup demo data
echo "🎭 Setting up demo data..."
python3 scripts/demo_setup.py

# Start the server
echo "🚀 Starting ReVault API server..."
echo ""
echo "📍 Access Points:"
echo "   🌐 API Server: http://localhost:8000"
echo "   🔧 Admin Dashboard: http://localhost:8000/admin-dashboard"
echo "   📚 API Docs: http://localhost:8000/docs"
echo ""
echo "🔐 Demo Credentials:"
echo "   👤 User: demo_user / demo123"
echo "   🛡️ Admin: admin@revault-demo.local / AdminDemo123!"
echo ""
echo "Press Ctrl+C to stop the server"
echo "================================="

python3 main.py
