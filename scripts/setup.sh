#!/bin/bash

set -euo pipefail

echo "🚀 Setting up development environment..."
echo ""

./scripts/setup-vscode.sh
echo ""

./scripts/setup-precommit.sh
echo ""

echo "🎉 Development environment setup complete!"
