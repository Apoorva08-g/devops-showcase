# 🐳 DevOps Showcase

> A student project demonstrating Docker containerization and GitHub Actions CI/CD with a live Node.js/Express dashboard.

![Node.js](https://img.shields.io/badge/Node.js-20-green?logo=node.js)
![Docker](https://img.shields.io/badge/Docker-ready-blue?logo=docker)
![CI/CD](https://img.shields.io/badge/CI%2FCD-GitHub%20Actions-orange?logo=github-actions)

---

## 📁 Project Structure

```
devops-showcase/
├── app/
│   ├── server.js             # Express app with /api/health & /api/info
│   ├── package.json
│   ├── Dockerfile            # Multi-stage Docker build
│   ├── .dockerignore
│   └── public/
│       └── index.html        # Live dashboard UI
│   └── __tests__/
│       └── server.test.js    # Jest + Supertest API tests
├── docker-compose.yml        # Local orchestration
└── .github/
    └── workflows/
        └── ci-cd.yml         # GitHub Actions pipeline
```

---

## 🚀 Running Locally

### Option 1 — Docker Compose (recommended)

```bash
# Build and start the container
docker compose up --build

# Visit the app
open http://localhost:3000
```

### Option 2 — Plain Node.js (no Docker)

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
- `GET /api/health` — returns `{ status: "ok" }`
- `GET /api/info` — returns system metadata (hostname, memory, uptime, etc.)

---

## 🐳 Docker — Key Concepts Demonstrated

| Concept | Where |
|---|---|
| Multi-stage build | `Dockerfile` — `deps` stage caches `node_modules`, `runtime` stage is lean |
| Non-root user | `USER appuser` in Dockerfile — security best practice |
| Health check | `HEALTHCHECK` in Dockerfile + `docker-compose.yml` |
| Environment variables | `NODE_ENV`, `PORT`, `CONTAINERIZED` injected at runtime |
| Layer caching | `COPY package*.json` before `COPY . .` for faster rebuilds |
| .dockerignore | Excludes `node_modules`, tests, `.env` from image context |

---

## ⚙️ CI/CD Pipeline — GitHub Actions

The pipeline at `.github/workflows/ci-cd.yml` has **two jobs**:

```
Push to main
    │
    ▼
┌─────────┐     fails     ┌──────────────────────────┐
│  test   │ ────────────▶ │  Pipeline stops. No build │
└────┬────┘               └──────────────────────────┘
     │ passes
     ▼
┌──────────────────┐
│  build & push    │  ← only on main branch
│  (Docker Hub)    │
└──────────────────┘
```

### Setting up Docker Hub secrets

In your GitHub repo → **Settings → Secrets → Actions**, add:

| Secret name | Value |
|---|---|
| `DOCKERHUB_USERNAME` | Your Docker Hub username |
| `DOCKERHUB_TOKEN` | Docker Hub access token (not password) |

### Image tags

Every successful push to `main` produces two tags:
- `latest` — always points to the newest build
- `sha-<git-sha>` — immutable, traceable to exact commit

---

## 📡 API Endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/api/health` | Liveness check — returns `{ status: "ok", uptime }` |
| GET | `/api/info` | System info — hostname, platform, Node version, memory |

---

## 🔑 DevOps Concepts Covered

- ✅ **Containerization** — Dockerfile with multi-stage build
- ✅ **Image optimization** — `.dockerignore`, non-root user, layer caching
- ✅ **Health checks** — container self-reports readiness
- ✅ **Environment config** — 12-factor app style, no hardcoded values
- ✅ **Automated testing** — Jest + Supertest in CI
- ✅ **CI/CD pipeline** — test → build → push with GitHub Actions
- ✅ **Artifact management** — Docker images tagged with Git SHA
- ✅ **Secret management** — credentials in GitHub Secrets, never in code

---

## 👤 Author

Built as part of a DevOps fundamentals course.
Feel free to fork and extend — add Kubernetes manifests, Terraform, monitoring with Prometheus, etc!
