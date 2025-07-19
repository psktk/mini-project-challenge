#!/bin/bash

set -euo pipefail

echo "🚀 Setting up development environment..."

echo -n "🔧 Configuring VSCode settings..."

mkdir -p .vscode

cat <<EOF > .vscode/settings.json
{
  "gopls": {
    "formatting.local": "gitdev.devops.krungthai.com/mini-project-challenge/team049"
  }
}
EOF

echo -e "\r✅ VSCode settings configured.   "
