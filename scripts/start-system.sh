#!/bin/bash

set -euo pipefail

echo "🚀 Starting ArisePreQ Loan Pre-Qualification System"
echo ""

make docker-build
echo ""

make k8s-deploy
echo ""

echo "✅ Deployment complete. System is now running."
