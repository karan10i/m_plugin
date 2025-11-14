#!/bin/bash

# Plugin Web - Quick Start Setup Script
# This script automates the initial setup for local development

set -e  # Exit on error

echo "🎵 Plugin Web - Setup Script"
echo "================================"
echo ""

# Check Node.js version
echo "Checking Node.js version..."
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Error: Node.js 18+ required. Current version: $(node -v)"
    exit 1
fi
echo "✅ Node.js version: $(node -v)"
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ Error: npm not found. Please install Node.js and npm."
    exit 1
fi
echo "✅ npm version: $(npm -v)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install
echo "✅ Dependencies installed"
echo ""

# Copy environment files
echo "📝 Setting up environment variables..."

if [ ! -f "apps/web/.env.local" ]; then
    cp apps/web/.env.example apps/web/.env.local
    echo "✅ Created apps/web/.env.local"
else
    echo "⚠️  apps/web/.env.local already exists, skipping..."
fi

if [ ! -f "apps/api/.env" ]; then
    cp apps/api/.env.example apps/api/.env
    echo "✅ Created apps/api/.env"
else
    echo "⚠️  apps/api/.env already exists, skipping..."
fi
echo ""

# Check for Docker
echo "🐳 Checking for Docker..."
if command -v docker &> /dev/null; then
    echo "✅ Docker found"
    
    # Ask if user wants to start Docker services
    read -p "Start PostgreSQL and Redis via Docker? (y/n) " -n 1 -r
    echo ""
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        echo "Starting Docker services..."
        docker-compose up -d postgres redis
        echo "✅ Database services started"
        echo ""
        
        # Wait for PostgreSQL to be ready
        echo "⏳ Waiting for PostgreSQL to be ready..."
        sleep 5
        
        # Run migrations
        echo "🗄️  Running database migrations..."
        cd packages/db
        npm run generate
        npm run migrate
        cd ../..
        echo "✅ Database migrations complete"
        echo ""
    fi
else
    echo "⚠️  Docker not found. You'll need to set up PostgreSQL and Redis manually."
    echo ""
fi

# Build packages
echo "🔨 Building packages..."
npm run build
echo "✅ Packages built"
echo ""

# Success message
echo "================================"
echo "✨ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Review environment variables in apps/web/.env.local and apps/api/.env"
echo "2. Start development servers: npm run dev"
echo "3. Frontend: http://localhost:3000"
echo "4. Backend API: http://localhost:3001"
echo ""
echo "For more information, see README.md"
echo "================================"
