#!/bin/bash

set -e

echo "🧹 Cleaning Kubernetes resources..."

function delete_resource() {
    local file=$1
    kubectl delete -f $file --ignore-not-found=true >/dev/null
}

cd deploy

# Clean frontend resources
delete_resource frontend-deployment.yaml
delete_resource frontend-service.yaml
delete_resource frontend-secrets.yaml

# Clean backend resources
delete_resource backend-deployment.yaml
delete_resource backend-service.yaml
delete_resource backend-secrets.yaml

# Clean database resources
delete_resource database-statefulset.yaml
delete_resource database-service.yaml
delete_resource database-configmap.yaml
delete_resource database-pvc.yaml
delete_resource database-secrets.yaml

echo "✅ Kubernetes resources cleaned up!"
