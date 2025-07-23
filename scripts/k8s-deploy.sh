#!/bin/bash
# Script to deploy Kubernetes resources for ArisePreQ Loan Pre-Qualification System
set -e

# Clean existing resources first
make k8s-clean

cd deploy

# Deploy database resources
kubectl apply -f database-secrets.yaml >/dev/null
kubectl apply -f database-pvc.yaml >/dev/null
kubectl apply -f database-configmap.yaml >/dev/null
kubectl apply -f database-statefulset.yaml >/dev/null
kubectl apply -f database-service.yaml >/dev/null

echo "⏳ Waiting for database to be ready..."
kubectl wait --for=condition=ready pod -l app=database --timeout=60s >/dev/null

# Deploy backend resources
kubectl apply -f backend-secrets.yaml >/dev/null
kubectl apply -f backend-deployment.yaml >/dev/null
kubectl apply -f backend-service.yaml >/dev/null

echo "⏳ Waiting for backend to be ready..."
kubectl wait --for=condition=ready pod -l app=backend --timeout=60s >/dev/null

# Deploy frontend resources
kubectl apply -f frontend-secrets.yaml >/dev/null
kubectl apply -f frontend-deployment.yaml >/dev/null
kubectl apply -f frontend-service.yaml >/dev/null

echo "⏳ Waiting for frontend to be ready..."
kubectl wait --for=condition=ready pod -l app=frontend --timeout=60s >/dev/null

echo "✅ Deployment complete!"
