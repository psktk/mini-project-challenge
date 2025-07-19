#!/bin/bash

set -e

echo "🔧 Setting up pre-commit hooks..."

# Check if pre-commit is installed
if ! command -v pre-commit &> /dev/null; then
    echo "📦 Installing pre-commit..."
    if command -v brew &> /dev/null; then
        brew install pre-commit
    elif command -v pip3 &> /dev/null; then
        pip3 install pre-commit
    else
        echo "❌ Please install pre-commit manually: https://pre-commit.com/#installation"
        exit 1
    fi
fi

# Install the git hook scripts
echo "🪝 Installing pre-commit hooks..."
pre-commit install

# Run hooks on all files to ensure they work
echo "🧪 Testing hooks on existing files..."
pre-commit run --all-files || echo "⚠️  Some files were fixed - this is normal for first setup"

echo "✅ Pre-commit hooks are ready!"
echo "ℹ️  Tests will now run automatically before each commit"
