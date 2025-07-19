#!/bin/bash

# Pre-commit test runner for frontend unit tests
# This script runs all frontend unit tests and exits with error code if any fail

set -e  # Exit on any error

echo "🧪 Running frontend unit tests..."

# Change to the frontend directory where the Next.js/React code is located
cd "$(dirname "$0")/../frontend"

# Check if node_modules exists, if not install dependencies
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Run Jest tests
if npm run test -- --passWithNoTests --watchAll=false; then
    echo "✅ All frontend tests passed!"
    exit 0
else
    echo "❌ Frontend tests failed! Commit aborted."
    exit 1
fi
