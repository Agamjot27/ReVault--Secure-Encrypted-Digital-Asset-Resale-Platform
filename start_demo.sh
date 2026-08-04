#!/bin/bash

echo "🚀 Starting ReVault Demo Environment"
echo "===================================="

# Check if MongoDB is running
if ! pgrep -x "mongod" > /dev/null; then
    echo "⚠️  MongoDB not running. Please start MongoDB first:"
    echo "   brew services start mongodb/brew/mongodb-community"
    echo "   or: mongod"
    exit 1
fi

# Start backend
echo "🔧 Starting ReVault Backend..."
cd revault-backend

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo "📦 Creating Python virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
source venv/bin/activate

# Install dependencies
echo "📦 Installing Python dependencies..."
pip install -r requirements.txt

# Setup database
echo "🗄️  Setting up database..."
python setup.py

# Create .env if it doesn't exist
if [ ! -f ".env" ]; then
    echo "⚙️  Creating .env file..."
    cp .env.example .env
fi

# Start backend server
echo "🚀 Starting FastAPI server on http://localhost:8000"
python main.py &
BACKEND_PID=$!

# Wait a moment for backend to start
sleep 3

# Start frontend
echo "🎨 Starting React frontend..."
cd ../revault-frontend

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing Node.js dependencies..."
    npm install
fi

# Start frontend
echo "🚀 Starting React server on http://localhost:3000"
npm start &
FRONTEND_PID=$!

echo ""
echo "✅ ReVault Demo Environment Started!"
echo "===================================="
echo "🌐 Frontend: http://localhost:3000"
echo "🔧 Backend API: http://localhost:8000"
echo "📚 API Docs: http://localhost:8000/docs"
echo ""
echo "🔐 Demo Credentials:"
echo "   Admin: admin / secure_admin_password_2024"
echo "   User:  demo_user / demo123"
echo ""
echo "📋 Demo Flow:"
echo "1. Visit http://localhost:3000"
echo "2. Click 'List Asset' in navigation"
echo "3. Fill out the form with sensitive data"
echo "4. Login as admin to view encrypted data"
echo "5. Access http://localhost:8000/docs for API testing"
echo ""
echo "Press Ctrl+C to stop all servers"

# Wait for user to stop
wait $BACKEND_PID $FRONTEND_PID
