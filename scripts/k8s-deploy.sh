#!/bin/bash
# Script to deploy Kubernetes resources for ArisePreQ Loan Pre-Qualification System
set -e

# Clean existing resources first
make k8s-clean

cd deploy

# Deploy database resources
kubectl apply -f database-secrets.yaml
kubectl apply -f database-pvc.yaml
kubectl apply -f database-configmap.yaml
kubectl apply -f database-statefulset.yaml
kubectl apply -f database-service.yaml

echo "⏳ Waiting for Database to be ready..."
kubectl wait --for=condition=ready pod -l app=database --timeout=60s

# Deploy backend resources
kubectl apply -f backend-secrets.yaml
kubectl apply -f backend-deployment.yaml
kubectl apply -f backend-service.yaml

echo "⏳ Waiting for Backend to be ready..."
kubectl wait --for=condition=ready pod -l app=backend --timeout=60s

# Deploy frontend resources
kubectl apply -f frontend-secrets.yaml
kubectl apply -f frontend-deployment.yaml
kubectl apply -f frontend-service.yaml

echo "⏳ Waiting for Frontend to be ready..."
kubectl wait --for=condition=ready pod -l app=frontend --timeout=60s

# Print service URLs
echo ""
echo "✅ Deployment complete!"
