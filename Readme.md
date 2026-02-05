# 🚀 API Design and Management in Kong

This repository contains a hands-on lab for practicing:

- Designing APIs with Kong.
- Managing and versioning APIs.
- API routing and deployment strategies.


Everything runs using **Docker Compose** and **Kong in DB-less mode**.

## 📁 Prerequisites

Make sure you have installed:

- Docker
- Docker Compose
- Git

---

You can verify your Docker installation with:
```bash
docker --version

docker compose version
```

## ✅ Getting Started
### 1.Create a Docker Network

Create a dedicated network for Kong:
```bash
docker network create kong-net
```

To check existing Docker networks, run:
```bash
docker network ls
```

You should see kong-net listed.

---
### 2.Start Kong Gateway

Start all services using Docker Compose:
```bash
docker compose up -d
```

Test the backend directly (bypass Kong)
```bash
curl http://localhost:3000/v1/hello
curl http://localhost:3000/v2/hello
```
Expected response:
```
{"version":"v1","message":"Hello from Backend V1","request_id":"n/a"}
```
Test API Routing via Kong (Path-based Routing)
```bash
curl http://localhost:8000/api/v1/hello
curl http://localhost:8000/api/v2/hello
```

Test Multiple Services Routing
```bash
curl http://localhost:8000/users/v1/users
curl http://localhost:8000/order/v1/order
```

Test Host-based Routing
```bash
curl -H "Host: internal.example.com" http://localhost:8000/hello
```

---
## 🧹 3.Cleanup (Stop and Remove Containers)
When you are done, you can stop and remove all running containers:
```bash
docker compose down
```

If you also want to remove the custom network:
```bash
docker network rm kong-net
```