#!/bin/bash

set -euo pipefail

echo "🚀 Starting ArisePreQ Loan Pre-Qualification System"

make docker-build
make k8s-clean
make k8s-deploy

echo "✅ Deployment complete. System is now running."
