# ✅ Todo App

> A full-stack Todo application containerized with Docker and deployed via GitHub Actions CI/CD pipeline.

![Node.js](https://img.shields.io/badge/Node.js-20-green?logo=node.js)
![Docker](https://img.shields.io/badge/Docker-ready-blue?logo=docker)
![CI/CD](https://img.shields.io/badge/CI%2FCD-GitHub%20Actions-orange?logo=github-actions)

---

## 🚀 What this app does

A simple but fully functional Todo app where you can:
- ➕ Add new tasks
- ✅ Mark tasks as completed
- 🗑️ Delete tasks
- 🔍 Filter by All / Active / Completed

Built with **Node.js + Express** on the backend, plain **HTML/CSS/JS** on the frontend, and wired up with a full **DevOps pipeline**.

---

## 📁 Project Structure

```
todo-app/
├── docker-compose.yml
├── .gitignore
└── app/
    ├── server.js               # Express API (CRUD endpoints)
    ├── package.json
    ├── Dockerfile              # Multi-stage Docker build
    ├── .dockerignore
    ├── public/
    │   └── index.html          # Todo UI
    └── __tests__/
        └── server.test.js      # Jest + Supertest (7 tests)
└── .github/
    └── workflows/
        └── ci-cd.yml           # GitHub Actions pipeline
```

---

## 🏃 Running Locally

### With Docker (recommended)
```bash
docker compose up --build
```
Visit **http://localhost:3000**

### Without Docker
```bash
cd app
npm install
npm start
```

---

## 🧪 Running Tests

```bash
cd app
npm install
npm test
```

Tests cover:
- `GET /api/health` — health check
- `GET /api/todos` — fetch all todos
- `POST /api/todos` — create a todo
- `POST /api/todos` — reject empty text (400)
- `PATCH /api/todos/:id` — toggle completed
- `DELETE /api/todos/:id` — delete a todo
- `DELETE /api/todos/:id` — 404 for unknown id

---

## 📡 API Endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/todos` | Get all todos |
| POST | `/api/todos` | Create a new todo |
| PATCH | `/api/todos/:id` | Toggle completed |
| DELETE | `/api/todos/:id` | Delete a todo |

---

## ⚙️ CI/CD Pipeline

Every push to `main` triggers:

```
Push to GitHub
      ↓
🧪 Install & Test (Jest)
      ↓
🐳 Build Docker Image
      ↓
🚀 Push to Docker Hub
```

### Required GitHub Secrets
| Secret | Value |
|---|---|
| `DOCKERHUB_USERNAME` | Your Docker Hub username |
| `DOCKERHUB_TOKEN` | Your Docker Hub access token |

---

## 🔑 DevOps Concepts Covered

- ✅ Containerization with Docker
- ✅ Multi-stage Docker build
- ✅ Non-root user for security
- ✅ Health checks
- ✅ Automated testing in CI
- ✅ CI/CD with GitHub Actions
- ✅ Docker image push to Docker Hub
- ✅ Secret management with GitHub Secrets

---

## 👤 Author

Built as part of a DevOps fundamentals course.
