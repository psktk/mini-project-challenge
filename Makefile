
# Default target
.PHONY: help
help:
	@echo "ArisePreQ Loan Pre-Qualification System"
	@echo "Available commands:"
	@grep -E '^.PHONY:\s+[^#]*(##.*)?' $(MAKEFILE_LIST) | sort | cut -d ':' -f 2 | awk 'BEGIN {FS = "#"}; {printf "\033[36m%-30s\033[0m %s\n", $$1, $$2}'
.PHONY: setup
setup:
	@scripts/setup.sh


# Start the complete system
.PHONY: start
start:
	@echo "Starting ArisePreQ system..."
	@./scripts/start-system.sh

.PHONY: docker-check
docker-check:
	@echo "🔍 Checking Docker setup..."
	@echo "Docker contexts:"
	@docker context ls
	@echo ""
	@echo "Current Docker context:"
	@docker context show
	@echo ""
	@echo "Testing Docker connection..."
	@docker info > /dev/null 2>&1 && echo "✅ Docker is working!" || echo "❌ Docker is not working"

.PHONY: start-db
start-db:
	@echo "Starting PostgreSQL database..."
	@$(MAKE) docker-check
	@cd backend && docker-compose up -d postgres
	@echo "Waiting for PostgreSQL to be ready..."
	@sleep 5
	@cd backend && docker-compose exec postgres pg_isready -U loan_user -d loan_app || (echo "Database not ready, waiting..." && sleep 10)

.PHONY: stop-db
stop-db:
	@echo "Stopping PostgreSQL database..."
	@cd backend && docker-compose down

# Start local development
.PHONY: start-local
start-local:
	@echo "Starting local development..."
	@echo "Checking dependencies..."
	@cd backend && go mod download
	@cd frontend && npm install
	@$(MAKE) start-db
	@echo "Starting backend and frontend (use Ctrl+C to stop)..."
	@trap 'make stop-db; kill %1 %2 2>/dev/null; exit' INT; \
	(cd backend && if [ -f .env ]; then export $$(grep -v '^#' .env | xargs); fi && go run .) & \
	sleep 3 && \
	(cd frontend && if [ -f .env ]; then export $$(grep -v '^#' .env | xargs); fi && npm run dev) & \
	wait

.PHONY: stop-local
stop-local:
	@echo "Stopping local development services..."
	@echo "Killing processes on ports 30080, 30090..."
	@for port in 30080 30090; do \
		PID=$$(lsof -ti:$$port 2>/dev/null); \
		if [ ! -z "$$PID" ]; then \
			echo "Killing process $$PID on port $$port"; \
			kill $$PID 2>/dev/null || echo "Failed to kill process on port $$port"; \
		else \
			echo "No process found on port $$port"; \
		fi; \
	done
	@echo "✅ Local development services stopped."

# Build all components
.PHONY: build
build:
	@echo "Building backend..."
	@cd backend && go build -o main .
	@echo "Backend binary built: backend/main"
	@echo "Building frontend..."
	@cd frontend && npm run build
	@echo "Frontend build completed: frontend/.next/"
	@echo "All components built successfully!"

# Clean build artifacts
.PHONY: clean
clean:
	@echo "Cleaning build artifacts..."
	@rm -f backend/main
	@rm -rf backend/coverage.out backend/coverage.html
	@rm -rf frontend/.next frontend/out
	@rm -rf frontend/coverage
	@rm -rf e2e/test-results e2e/playwright-report
	@$(MAKE) stop-db
	@echo "Build artifacts cleaned!"

# Build Docker images
.PHONY: docker-build
docker-build:
	@echo "Building Docker images..."
	@docker build -t team049-backend ./backend
	@docker build -t team049-frontend ./frontend
	@echo "Pulling PostgreSQL image..."
	@docker pull postgres:latest
	@echo "Docker images built successfully!"

# Deploy to Kubernetes
.PHONY: k8s-deploy
k8s-deploy:
	@$(MAKE) k8s-clean
	@echo ""
	@echo "🔄 Deploying to Kubernetes..."
	@kubectl apply -f deploy/database-secrets.yaml
	@kubectl apply -f deploy/database-pvc.yaml
	@kubectl apply -f deploy/database-configmap.yaml
	@kubectl apply -f deploy/database-statefulset.yaml
	@kubectl apply -f deploy/database-service.yaml
	@echo ""
	@echo "⏳ Waiting for Database to be ready..."
	@kubectl wait --for=condition=ready pod -l app=database --timeout=120s
	@kubectl apply -f deploy/backend-secrets.yaml
	@kubectl apply -f deploy/backend-deployment.yaml
	@kubectl apply -f deploy/backend-service.yaml
	@kubectl apply -f deploy/frontend-secrets.yaml
	@kubectl apply -f deploy/frontend-deployment.yaml
	@kubectl apply -f deploy/frontend-service.yaml
	@echo ""
	@echo "✅ Deployment complete! Services will be available at:"
	@echo "  Frontend: http://localhost:30080"
	@echo "  Backend: http://localhost:30090"
	@echo "  Database: http://localhost:30050"

# Clean Kubernetes resources
.PHONY: k8s-clean
k8s-clean:
	@echo "🧹 Cleaning Kubernetes resources..."
	@kubectl delete -f deploy/frontend-deployment.yaml --ignore-not-found=true
	@kubectl delete -f deploy/frontend-service.yaml --ignore-not-found=true
	@kubectl delete -f deploy/frontend-secrets.yaml --ignore-not-found=true
	@kubectl delete -f deploy/backend-deployment.yaml --ignore-not-found=true
	@kubectl delete -f deploy/backend-service.yaml --ignore-not-found=true
	@kubectl delete -f deploy/backend-secrets.yaml --ignore-not-found=true
	@kubectl delete -f deploy/database-statefulset.yaml --ignore-not-found=true
	@kubectl delete -f deploy/database-service.yaml --ignore-not-found=true
	@kubectl delete -f deploy/database-configmap.yaml --ignore-not-found=true
	@kubectl delete -f deploy/database-pvc.yaml --ignore-not-found=true
	@kubectl delete -f deploy/database-secrets.yaml --ignore-not-found=true
	@echo "✅ Kubernetes resources cleaned!"


# Backend commands
.PHONY: bed-test-cov
bed-test-cov:
	@echo "Running backend coverage tests..."
	@cd backend && go test -v -cover -coverprofile=coverage.out ./...
	@cd backend && go tool cover -html=coverage.out -o coverage.html
	@echo "Coverage report generated: backend/coverage.html"

# Run backend tests
.PHONY: bed-test
bed-test:
	@echo "Running backend tests..."
	@cd backend && go test -v ./...


# Frontend commands
.PHONY: fed-test-cov
fed-test-cov:
	@echo "Running frontend coverage tests..."
	@cd frontend && npm run test:coverage

# Run frontend tests
.PHONY: fed-test
fed-test:
	@echo "Running frontend tests..."
	@cd frontend && npm run test -- --passWithNoTests --watchAll=false

# Run e2e
.PHONY: e2e
e2e:
	@echo "🔴 Killing any existing backend and frontend processes..."
	@$(MAKE) stop-local
	@echo ""
	@echo "🚀 Step 1/5: Building applications..."
	@$(MAKE) build
	@echo ""
	@echo "🚀 Step 2/5: Starting PostgreSQL database..."
	@$(MAKE) start-db
	@echo ""
	@echo "🚀 Step 3/5: Starting backend service..."
	@cd backend && if [ -f .env ]; then export $$(grep -v '^#' .env | xargs); fi && ./main &
	@sleep 3
	@echo ""
	@echo "🚀 Step 4/5: Starting frontend service..."
	@cd frontend && if [ -f .env ]; then export $$(grep -v '^#' .env | xargs); fi && npm start &
	@sleep 5
	@echo ""
	@echo "🚀 Step 5/5: Running Playwright tests..."
	@cd e2e && npm install && if [ -f .env ]; then export $$(grep -v '^#' .env | xargs); fi && npm test; \
	TEST_RESULT=$$?; \
	if [ $$TEST_RESULT -eq 0 ]; then echo "✅ E2E tests passed!"; else echo "❌ E2E tests failed!"; fi; \
	exit $$TEST_RESULT
	@echo ""
	@echo "🔴 Killing backend and frontend processes..."
	@$(MAKE) stop-local

# Run all tests (backend, frontend, then e2e)
.PHONY: test
test:
	@echo "Running all tests..."
	@echo "1. Running backend tests..."
	@$(MAKE) bed-test
	@echo "2. Running frontend tests..."
	@$(MAKE) fed-test
	@echo "3. Running e2e tests..."
	@$(MAKE) e2e
	@echo "✅ All tests completed!"


# Run k6 load tests
.PHONY: smoke-test
smoke-test:
	@echo "Running smoke tests..."
	@k6 run k6/01-api-apply-loans.smoke.test.js --env BASE_URL=http://localhost:30090 --vus 1 --iterations 1

.PHONY: load-test
load-test:
	@echo "Running load average tests..."
	@k6 run k6/02-api-apply-loans.average.test.js --env BASE_URL=http://localhost:30090

.PHONY: stress-test
stress-test:
	@echo "Running stress tests..."
	@k6 run k6/03-api-apply-loans.stress.test.js --env BASE_URL=http://localhost:30090

.PHONY: spike-test
spike-test:
	@echo "Running spike tests..."
	@k6 run k6/04-api-apply-loans.spike.test.js --env BASE_URL=http://localhost:30090

.PHONY: load-web-test
load-web-test:
	@echo "Running load web tests..."
	@k6 run k6/06-frontend-web.average.test.js --env FRONTEND_URL=http://localhost:30080

.PHONY: validate-payload-test
validate-payload-test:
	@echo "Running test validate payload..."
	@k6 run k6/05-api-apply-loans.validation.test.js --env BASE_URL=http://localhost:30090  --vus 1 --iterations 1
