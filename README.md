# OpsMind AI

AI-powered DevOps Monitoring Platform.
# OpsMind AI 

## AI-Powered Cloud Native DevOps Monitoring Platform

OpsMind AI is a full-stack cloud-native DevOps monitoring platform built using React, Node.js, Docker, PostgreSQL, and AWS EC2.

The platform provides:

* Live infrastructure monitoring
* Cloud deployment workflow
* Dockerized architecture
* Authentication system
* Real-time metrics dashboard
* DevOps-oriented monitoring experience

This project was built as a portfolio-grade DevOps + Full Stack + Cloud Engineering project.

---

# Live Architecture

```text
Frontend (React + Vite)
        ↓
Backend API (Node.js + Express)
        ↓
System Metrics APIs
        ↓
Docker Containers
        ↓
AWS EC2 Ubuntu Server
```

---

#  Features

##  Authentication System

* User Registration
* User Login
* JWT Authentication
* Protected Dashboard Routes
* Logout Functionality

##  DevOps Monitoring Dashboard

* Live CPU Usage
* Live RAM Usage
* Disk Usage Monitoring
* Server Uptime
* Hostname Display
* Platform Information

## Cloud Deployment

* AWS EC2 Hosting
* Ubuntu Linux Server
* Dockerized Services
* Public IP Deployment

##  Full Stack Architecture

* React Frontend
* Node.js Backend
* Express APIs
* PostgreSQL Database
* Axios API Communication

---

#  Tech Stack

## Frontend

* React.js
* Vite
* Axios
* React Router DOM
* Lucide React

## Backend

* Node.js
* Express.js
* JWT Authentication
* Prisma ORM
* System Information APIs

## Database

* PostgreSQL

## DevOps & Cloud

* Docker
* Docker Compose
* AWS EC2
* Ubuntu Linux
* GitHub
* Git

---

#  Project Structure

```text
opsmind-ai/
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── Dockerfile
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   └── server.js
│   ├── prisma/
│   ├── Dockerfile
│   └── package.json
│
├── docker-compose.yml
├── .gitignore
└── README.md
```

---

# ⚙️ Local Development Setup

## 1. Clone Repository

```bash
git clone https://github.com/rupeshsonawane00012/opsmind-ai.git

cd opsmind-ai
```

---

# Docker Setup

## Start Containers

```bash
docker compose up --build
```

## Run in Detached Mode

```bash
docker compose up -d
```

## Stop Containers

```bash
docker compose down
```

---

# Backend Environment Variables

Create:

```text
backend/.env
```

Add:

```env
PORT=5000
JWT_SECRET=supersecret
DATABASE_URL=postgresql://postgres:postgres@postgres:5432/opsmind
```

---

#  API Endpoints

## Authentication APIs

### Register

```http
POST /api/auth/register
```

### Login

```http
POST /api/auth/login
```

---

## Metrics API

### Get Live System Metrics

```http
GET /api/metrics
```

Returns:

```json
{
  "cpu": "12.50",
  "usedMemory": "1.40",
  "diskUsed": "42.10",
  "uptime": "4.20"
}
```

---

# ☁️ AWS EC2 Deployment Guide

## 1. Launch EC2 Instance

Recommended:

* Ubuntu 22.04
* t2.micro or t3.micro

---

## 2. Open Security Group Ports

| Port | Purpose    |
| ---- | ---------- |
| 22   | SSH        |
| 5173 | Frontend   |
| 5000 | Backend    |
| 8000 | AI Service |

Source:

```text
0.0.0.0/0
```

---

## 3. Install Docker

```bash
sudo apt update

sudo apt install docker.io docker-compose -y
```

---

## 4. Clone Repository

```bash
git clone https://github.com/rupeshsonawane00012/opsmind-ai.git

cd opsmind-ai
```

---

## 5. Start Application

```bash
docker compose up --build -d
```

---

# Access URLs

## Frontend

```text
http://YOUR_PUBLIC_IP:5173
```

## Backend

```text
http://YOUR_PUBLIC_IP:5000
```

## Metrics API

```text
http://YOUR_PUBLIC_IP:5000/api/metrics
```

---

#  Future Improvements

## Planned Features

* Grafana Integration
* Prometheus Monitoring
* Kubernetes Deployment
* Jenkins CI/CD Pipeline
* AI Incident Analyzer
* Log Monitoring
* Slack Alerts
* Email Notifications
* Real-Time Charts
* Kubernetes Pod Monitoring

---

#  Resume Project Description

Built a cloud-native DevOps monitoring platform using React, Node.js, Docker, PostgreSQL, and AWS EC2. Implemented authentication, live infrastructure metrics monitoring, Dockerized microservices architecture, and real-time cloud dashboard visualization. Deployed the application on AWS with containerized services and Linux server management.

---

#  Skills Demonstrated

* Docker
* AWS EC2
* Linux
* Full Stack Development
* REST APIs
* Authentication Systems
* DevOps Fundamentals
* Cloud Deployment
* Infrastructure Monitoring
* Git & GitHub

---

# 📌 Author

## Rupesh Sonawane

GitHub:
[https://github.com/rupeshsonawane00012](https://github.com/rupeshsonawane00012)

---

# ⭐ Support

If you found this project helpful, consider giving it a star on GitHub.
