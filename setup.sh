#!/bin/bash

# Smart Inbox - Quick Setup Script
# This script helps you deploy Smart Inbox to AWS EKS

set -e

echo "========================================="
echo "SMART INBOX - QUICK SETUP"
echo "========================================="
echo ""

# Check prerequisites
echo "Checking prerequisites..."

command -v aws >/dev/null 2>&1 || { echo "❌ AWS CLI not found. Install it first."; exit 1; }
command -v kubectl >/dev/null 2>&1 || { echo "❌ kubectl not found. Install it first."; exit 1; }
command -v docker >/dev/null 2>&1 || { echo "❌ Docker not found. Install it first."; exit 1; }

echo "✅ All prerequisites found!"
echo ""

# Get AWS account ID
ACCOUNT_ID=$(aws sts get-caller-identity --query Account --output text)
echo "AWS Account ID: $ACCOUNT_ID"
echo ""

# Prompt for cluster name
read -p "Enter EKS cluster name [smart-inbox-cluster]: " CLUSTER_NAME
CLUSTER_NAME=${CLUSTER_NAME:-smart-inbox-cluster}

read -p "Enter AWS region [us-east-1]: " REGION
REGION=${REGION:-us-east-1}

echo ""
echo "Configuration:"
echo "  Cluster: $CLUSTER_NAME"
echo "  Region: $REGION"
echo "  Account: $ACCOUNT_ID"
echo ""

read -p "Continue with setup? (y/n): " CONFIRM
if [ "$CONFIRM" != "y" ]; then
    echo "Setup cancelled."
    exit 0
fi

echo ""
echo "Starting setup..."
echo ""

# Create DynamoDB table
echo "1. Creating DynamoDB table..."
aws dynamodb create-table \
  --table-name smart-inbox-messages \
  --attribute-definitions AttributeName=message_id,AttributeType=S \
  --key-schema AttributeName=message_id,KeyType=HASH \
  --billing-mode PAY_PER_REQUEST \
  --region $REGION 2>/dev/null && echo "✅ DynamoDB table created" || echo "⚠️  Table may already exist"

# Create ECR repository
echo "2. Creating ECR repository..."
aws ecr create-repository \
  --repository-name smart-inbox \
  --region $REGION 2>/dev/null && echo "✅ ECR repository created" || echo "⚠️  Repository may already exist"

echo ""
echo "========================================="
echo "SETUP COMPLETE!"
echo "========================================="
echo ""
echo "Next steps:"
echo "1. Create EKS cluster (see README.md)"
echo "2. Build and push Docker image"
echo "3. Deploy to Kubernetes"
echo "4. Run frontend"
echo ""
echo "For detailed instructions, see:"
echo "  - README.md"
echo "  - docs/DEPLOYMENT.md"
