#!/bin/bash

# Pre-commit test runner for Go unit tests
# This script runs all Go unit tests and exits with error code if any fail

set -e  # Exit on any error

echo "🧪 Running Go unit tests..."

# Change to the backend directory where Go code is located
cd "$(dirname "$0")/../backend"

# Run Go tests with verbose output and coverage
if go test -v ./...; then
    echo "✅ All tests passed!"
    exit 0
else
    echo "❌ Tests failed! Commit aborted."
    exit 1
fi
