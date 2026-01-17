# Smart Inbox: AI-Powered Message Routing System

[![AWS](https://img.shields.io/badge/AWS-EKS%20%7C%20Bedrock%20%7C%20DynamoDB-orange)](https://aws.amazon.com/)
[![Kubernetes](https://img.shields.io/badge/Kubernetes-1.31-blue)](https://kubernetes.io/)
[![Python](https://img.shields.io/badge/Python-3.11-green)](https://www.python.org/)
[![React](https://img.shields.io/badge/React-18.2-blue)](https://react.dev/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

> Real-time sentiment analysis and intelligent message prioritization using Kubernetes, AWS Bedrock (Claude AI), and React

![Smart Inbox Demo](docs/images/demo.png)

## 🎯 Overview

Smart Inbox is a production-ready, cloud-native application that automatically analyzes message sentiment using AI and routes them based on urgency. Built with modern technologies and AWS managed services, it demonstrates enterprise-grade architecture and best practices.

### Key Features

- 🤖 **AI-Powered Analysis** - Uses AWS Bedrock (Claude 3 Haiku) for sentiment detection
- ⚡ **Real-Time Processing** - Instant message analysis and routing
- 🎨 **Beautiful UI** - Modern React interface with real-time updates
- 📊 **Live Dashboard** - Statistics and message tracking
- 🚀 **Highly Available** - 2 pod replicas with auto-scaling
- 🔒 **Secure** - IAM roles, no hardcoded credentials
- 💰 **Cost-Effective** - Pay-per-use pricing model

## 🏗️ Architecture

```
┌─────────────┐
│   Browser   │
│  (React UI) │
└──────┬──────┘
       │
       ▼
┌─────────────────┐
│ Network Load    │
│   Balancer      │
└────────┬────────┘
         │
         ▼
┌─────────────────────────┐
│   Kubernetes Service    │
└────────┬────────────────┘
         │
    ┌────┴────┐
    ▼         ▼
┌────────┐ ┌────────┐
│ Pod 1  │ │ Pod 2  │
│FastAPI │ │FastAPI │
└───┬────┘ └───┬────┘
    │          │
    └────┬─────┘
         ▼
    ┌─────────────┐
    │ AWS Bedrock │
    │  (Claude)   │
    └─────────────┘
         │
         ▼
    ┌─────────────┐
    │  DynamoDB   │
    └─────────────┘
```

## 🛠️ Tech Stack

### Backend
- **Python 3.11** - Programming language
- **FastAPI** - Modern web framework
- **AWS Bedrock** - AI/ML service (Claude 3 Haiku)
- **Boto3** - AWS SDK for Python

### Infrastructure
- **Amazon EKS** - Managed Kubernetes service
- **Amazon DynamoDB** - NoSQL database
- **Amazon ECR** - Container registry
- **AWS Load Balancer** - Network load balancing
- **Docker** - Containerization

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **Axios** - HTTP client
- **CSS3** - Styling

## 📋 Prerequisites

- AWS Account with appropriate permissions
- AWS CLI configured
- Docker Desktop installed
- kubectl installed
- Node.js 18+ (for frontend)
- Python 3.11+ (for local development)

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/smart-inbox-eks.git
cd smart-inbox-eks
```

### 2. Set Up AWS Infrastructure

```bash
# Create DynamoDB table
aws dynamodb create-table \
  --table-name smart-inbox-messages \
  --attribute-definitions AttributeName=message_id,AttributeType=S \
  --key-schema AttributeName=message_id,KeyType=HASH \
  --billing-mode PAY_PER_REQUEST \
  --region us-east-1

# Create ECR repository
aws ecr create-repository \
  --repository-name smart-inbox \
  --region us-east-1
```

### 3. Create EKS Cluster

```bash
# Create cluster (takes 10-15 minutes)
aws eks create-cluster \
  --name smart-inbox-cluster \
  --region us-east-1 \
  --role-arn arn:aws:iam::<ACCOUNT_ID>:role/eks-cluster-role \
  --resources-vpc-config subnetIds=<SUBNET_IDS>

# Wait for cluster to be active
aws eks wait cluster-active --name smart-inbox-cluster --region us-east-1

# Update kubeconfig
aws eks update-kubeconfig --name smart-inbox-cluster --region us-east-1
```

### 4. Build and Deploy Backend

```bash
cd backend

# Build Docker image for AMD64
docker buildx build --platform linux/amd64 -t smart-inbox:latest .

# Login to ECR
aws ecr get-login-password --region us-east-1 | \
  docker login --username AWS --password-stdin <ACCOUNT_ID>.dkr.ecr.us-east-1.amazonaws.com

# Tag and push
docker tag smart-inbox:latest <ACCOUNT_ID>.dkr.ecr.us-east-1.amazonaws.com/smart-inbox:latest
docker push <ACCOUNT_ID>.dkr.ecr.us-east-1.amazonaws.com/smart-inbox:latest
```

### 5. Deploy to Kubernetes

```bash
cd ../kubernetes

# Update deployment.yaml with your account ID
# Then apply manifests
kubectl apply -f namespace.yaml
kubectl apply -f serviceaccount.yaml
kubectl apply -f deployment.yaml
kubectl apply -f service.yaml

# Get LoadBalancer URL
kubectl get svc smart-inbox-service -n smart-inbox
```

### 6. Run Frontend

```bash
cd ../frontend

# Install dependencies
npm install

# Update .env with LoadBalancer URL
echo "VITE_API_URL=http://<LOADBALANCER_URL>" > .env

# Start dev server
npm run dev
```

Open http://localhost:5173 in your browser!

## 📁 Project Structure

```
smart-inbox-eks/
├── backend/
│   ├── app/
│   │   ├── main.py              # FastAPI application
│   │   ├── sentiment.py         # Bedrock integration
│   │   ├── models.py            # Pydantic models
│   │   ├── database.py          # DynamoDB operations
│   │   └── requirements.txt     # Python dependencies
│   └── Dockerfile               # Container definition
├── kubernetes/
│   ├── namespace.yaml           # Kubernetes namespace
│   ├── serviceaccount.yaml      # Service account with IRSA
│   ├── deployment.yaml          # Deployment configuration
│   └── service.yaml             # LoadBalancer service
├── frontend/
│   ├── src/
│   │   ├── App.jsx              # Main component
│   │   ├── components/          # React components
│   │   └── api/                 # API client
│   ├── package.json
│   └── vite.config.js
├── docs/
│   ├── ARCHITECTURE.md          # Detailed architecture
│   ├── DEPLOYMENT.md            # Deployment guide
│   └── API.md                   # API documentation
└── README.md                    # This file
```

## 🧪 Testing

### Test API Endpoints

```bash
# Health check
curl http://<LOADBALANCER_URL>/health

# Analyze message
curl -X POST http://<LOADBALANCER_URL>/api/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "text": "I love this product!",
    "sender": "customer@example.com",
    "category": "feedback"
  }'

# Get messages
curl http://<LOADBALANCER_URL>/api/messages

# Get statistics
curl http://<LOADBALANCER_URL>/api/stats
```

### Demo Scenarios

**Positive Message:**
```
Text: "I absolutely love this product! Amazing quality and fast delivery!"
Expected: GREEN card, POSITIVE sentiment, NORMAL priority
```

**Negative Message:**
```
Text: "This is terrible! I want a refund immediately!"
Expected: RED card, NEGATIVE sentiment, HIGH priority with URGENT badge
```

**Neutral Message:**
```
Text: "Can you send me more information about pricing?"
Expected: GRAY card, NEUTRAL sentiment, NORMAL priority
```

## 📊 Monitoring

### Check Pod Status
```bash
kubectl get pods -n smart-inbox
```

### View Logs
```bash
kubectl logs -f -l app=smart-inbox -n smart-inbox
```

### Check Service
```bash
kubectl get svc -n smart-inbox
```

### Scale Deployment
```bash
kubectl scale deployment smart-inbox-api --replicas=3 -n smart-inbox
```

## 💰 Cost Estimate

**Monthly costs for development/testing:**

| Service | Cost |
|---------|------|
| EKS Control Plane | $73.00 |
| EC2 Nodes (2x t3.medium) | $60.74 |
| Network Load Balancer | $20.00 |
| DynamoDB | $1.00 |
| ECR | $0.10 |
| Bedrock (Claude) | $1.13 |
| Data Transfer | $5.00 |
| **Total** | **~$161/month** |

**Cost optimization tips:**
- Use Spot instances (70% savings)
- Reserved instances (33% savings)
- Scale down during off-hours
- Use Fargate for variable workloads

## 🔒 Security Best Practices

- ✅ IAM Roles for Service Accounts (IRSA)
- ✅ No hardcoded credentials
- ✅ ECR image scanning enabled
- ✅ Network policies (recommended)
- ✅ HTTPS/TLS (add ALB with certificate)
- ✅ Secrets management (use AWS Secrets Manager)

## 🚧 Troubleshooting

### Pods Not Starting

```bash
# Check pod status
kubectl describe pod -n smart-inbox -l app=smart-inbox

# Check logs
kubectl logs -n smart-inbox -l app=smart-inbox
```

### Image Pull Errors

**Issue:** Platform mismatch (ARM64 vs AMD64)

**Solution:**
```bash
docker buildx build --platform linux/amd64 -t smart-inbox:latest .
```

### DynamoDB Float Error

**Issue:** `Float types are not supported`

**Solution:** Already handled in `database.py` with Decimal conversion

### LoadBalancer Not Getting External IP

**Solution:** Wait 2-3 minutes for AWS to provision the NLB

## 📚 Documentation

- [Architecture Details](docs/ARCHITECTURE.md)
- [Deployment Guide](docs/DEPLOYMENT.md)
- [API Documentation](docs/API.md)
- [Complete Blog Post](docs/BLOG.md)

## 🎯 Use Cases

- **Customer Support** - Auto-route urgent complaints
- **Email Management** - Prioritize executive emails
- **Social Media** - Monitor brand sentiment
- **Product Reviews** - Identify critical issues
- **HR Feedback** - Escalate employee concerns
- **Healthcare** - Track patient satisfaction
- **Financial Services** - Compliance monitoring

## 🛣️ Roadmap

- [ ] Add authentication (AWS Cognito)
- [ ] Implement caching (Redis)
- [ ] Email notifications (SNS/SES)
- [ ] Advanced analytics dashboard
- [ ] Multi-language support
- [ ] Custom ML model training
- [ ] Multi-tenancy support
- [ ] Workflow automation

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your Profile](https://linkedin.com/in/yourprofile)
- Email: your.email@example.com

## 🙏 Acknowledgments

- AWS for excellent cloud services
- FastAPI community for the amazing framework
- Kubernetes community for robust orchestration
- React team for the powerful UI library

## 📸 Screenshots

### Dashboard
![Dashboard](docs/images/dashboard.png)

### Message Analysis
![Analysis](docs/images/analysis.png)

### Statistics
![Stats](docs/images/stats.png)

---

**⭐ If you found this project helpful, please give it a star!**

**📧 Questions? Open an issue or reach out!**
