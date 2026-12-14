#!/bin/bash

# Makazi Backend Quick Start Script

echo "🚀 Starting Makazi Backend Setup..."
echo ""

# Check Node.js installation
if ! command -v node &> /dev/null
then
    echo "❌ Node.js is not installed. Please install it from https://nodejs.org"
    exit 1
fi

echo "✓ Node.js detected: $(node -v)"
echo ""

# Navigate to server directory
cd server || exit

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
else
    echo "✓ Dependencies already installed"
fi

echo ""
echo "⚙️  Checking environment configuration..."

# Check if .env exists
if [ ! -f ".env" ]; then
    echo "⚠️  .env file not found. Creating from .env.example..."
    if [ -f ".env.example" ]; then
        cp .env.example .env
        echo "✓ Created .env file. Please update with your credentials:"
        echo "  - MONGODB_URI"
        echo "  - ACCESS_TOKEN_SECRET"
        echo "  - REFRESH_TOKEN_SECRET"
    else
        echo "❌ .env.example not found"
        exit 1
    fi
else
    echo "✓ .env file exists"
fi

echo ""
echo "✅ Setup complete!"
echo ""
echo "📝 Next steps:"
echo "1. Update .env with your MongoDB connection string"
echo "2. Generate strong JWT secrets (see BACKEND_SETUP.md)"
echo "3. Start MongoDB service"
echo "4. Run: npm run dev"
echo ""
echo "🌐 Server will run at: http://localhost:5000"
