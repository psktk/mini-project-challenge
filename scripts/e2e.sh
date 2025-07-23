#!/bin/bash

set -e

echo "🧪 Running e2e tests..."

make stop-local

echo ""
echo "🚀 Step 1/5: Building applications..."
make build

echo ""
echo "🚀 Step 2/5: Starting PostgreSQL database..."
make start-db

echo ""
echo "🚀 Step 3/5: Starting backend service..."
(cd backend && if [ -f .env ]; then export $(grep -v '^#' .env | xargs); fi && ./main &)
sleep 3

echo ""
echo "🚀 Step 4/5: Starting frontend service..."
(cd frontend && if [ -f .env ]; then export $(grep -v '^#' .env | xargs); fi && npm start &)
sleep 5

echo ""
echo "🚀 Step 5/5: Running Playwright tests..."
cd e2e && npm install && if [ -f .env ]; then export $(grep -v '^#' .env | xargs); fi && npm test
TEST_RESULT=$?
if [ $TEST_RESULT -eq 0 ]; then
    echo "✅ E2E tests passed!"
else
    echo "❌ E2E tests failed!"
fi
cd ..

make stop-local

exit $TEST_RESULT
