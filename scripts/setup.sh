#!/bin/bash

set -euo pipefail

echo "🚀 Setting up development environment..."
echo ""

echo -n "🔧 Configuring VSCode settings..."

mkdir -p .vscode

cat <<EOF > .vscode/settings.json
{
  "gopls": {
    "formatting.local": "gitdev.devops.krungthai.com/mini-project-challenge/team049"
  },
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit",
    "source.organizeImports": "explicit"
  },
  "[typescript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[typescriptreact]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[json]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[css]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[scss]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[html]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[markdown]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[yaml]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  }
}
EOF

echo -e "\r✅ VSCode settings configured.   "
echo ""

./scripts/setup-precommit.sh
echo ""

echo "🎉 Development environment setup complete!"
