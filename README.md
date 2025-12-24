# Notes API – Docker & Redis (DevOps Project)

A simple Notes API built with Node.js and Redis, fully containerized using Docker Compose.
This project demonstrates core DevOps fundamentals in a practical, hands-on way.

---

## 🚀 Tech Stack
- Node.js
- Redis
- Docker
- Docker Compose

---

## 🧱 Architecture
- **API Service**: Node.js application
- **Redis Service**: Used for caching / data storage
- **Docker Network**: Service discovery via container names
- **Docker Volumes**: Persistent Redis data
- **Health Checks**: Ensure Redis readiness
- **Restart Policies**: Self-healing containers

---

## ⚙️ Environment Variables
Create a `.env` file (not committed to GitHub):

```env
PORT=3000
REDIS_URL=redis://redis:6379
