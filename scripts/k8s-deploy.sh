#!/bin/bash
# Script to deploy Kubernetes resources for ArisePreQ Loan Pre-Qualification System
set -e

# Clean existing resources first
make k8s-clean

echo "🚀 Deploying Kubernetes resources..."

function deploy_resource() {
    local file=$1
    kubectl apply -f $file >/dev/null
}

function wait_pod_ready() {
    local label=$1
    local timeout=$2
    kubectl wait --for=condition=ready pod -l app=$label --timeout=${timeout} >/dev/null
}

cd deploy

# Deploy database resources
deploy_resource database-secrets.yaml
deploy_resource database-pvc.yaml
deploy_resource database-configmap.yaml
deploy_resource database-statefulset.yaml
deploy_resource database-service.yaml

echo "⏳ Waiting for database to be ready..."
wait_pod_ready database 60s

# Deploy backend resources
deploy_resource backend-secrets.yaml
deploy_resource backend-deployment.yaml
deploy_resource backend-service.yaml

echo "⏳ Waiting for backend to be ready..."
wait_pod_ready backend 60s

# Deploy frontend resources
deploy_resource frontend-secrets.yaml
deploy_resource frontend-deployment.yaml
deploy_resource frontend-service.yaml

echo "⏳ Waiting for frontend to be ready..."
wait_pod_ready frontend 60s

echo "✅ Deployment complete!"
