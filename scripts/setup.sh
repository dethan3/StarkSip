#!/bin/bash

# StarkSip Setup Script
# This script helps you set up the development environment

set -e

echo "🚀 StarkSip Setup Script"
echo "========================"
echo ""

# Check if pnpm is installed
if ! command -v pnpm &> /dev/null; then
    echo "❌ pnpm is not installed. Please install it first:"
    echo "   npm install -g pnpm"
    exit 1
fi

echo "✅ pnpm found"

# Check if PostgreSQL is running
if ! command -v psql &> /dev/null; then
    echo "⚠️  PostgreSQL not found. You'll need to set up a database manually."
else
    echo "✅ PostgreSQL found"
fi

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
pnpm install

# Check if .env.local exists
if [ ! -f .env.local ]; then
    echo ""
    echo "📝 Creating .env.local from template..."
    cp env.template .env.local
    echo "✅ .env.local created"
    echo ""
    echo "⚠️  IMPORTANT: Edit .env.local and fill in your API keys:"
    echo "   - Clerk keys (https://dashboard.clerk.com)"
    echo "   - Chipi keys (https://chipipay.com)"
    echo "   - Database URL"
    echo "   - Starknet RPC URL"
    echo ""
else
    echo "✅ .env.local already exists"
fi

# Generate Prisma Client
echo ""
echo "🔧 Generating Prisma Client..."
pnpm db:generate

echo ""
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Edit .env.local with your API keys"
echo "2. Set up your PostgreSQL database"
echo "3. Run: pnpm db:migrate"
echo "4. Run: pnpm dev"
echo ""
echo "📚 For detailed instructions, see QUICK_START.md"
