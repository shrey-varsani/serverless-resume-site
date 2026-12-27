# Serverless Resume Site

![CI](https://github.com/shrey-varsani/serverless-resume-site/actions/workflows/ci.yml/badge.svg)

A portfolio/resume web app paired with a visitor counter API and Terraform infrastructure definitions, built around a **local-first, zero-cost validation workflow**. You can run the app, test the API, build the frontend, and validate the Terraform configuration locally and in CI without an AWS account or deployed cloud resources.

> **Current status:** Local development, Terraform validation, and GitHub Actions CI are set up in this repository. No live AWS environment is deployed yet.

## Architecture

See [architecture.md](./architecture.md) for the full design and diagram. As the codebase exists today:

- **Frontend (`frontend/`)** — React + Vite + Tailwind CSS static resume site. On load, it calls `VITE_API_URL` or defaults to `http://localhost:8080/views`.
- **Backend (`backend/`)** — Zero-dependency Node.js visitor counter API simulating AWS Lambda + DynamoDB locally. `server.js` exposes `GET` / `POST /views` over Node's built-in `http` module, and `handler.js` increments and persists the count in `count.json`.
- **Infrastructure (`infra/`)** — Terraform definitions for AWS S3 (static website hosting), DynamoDB (on-demand table), CloudWatch Logs + least-privilege IAM role/policy, Lambda (Node.js 20), and API Gateway HTTP API v2 (`GET /views`). No remote backend is configured, so validation runs offline without AWS credentials.
- **CI (`.github/workflows/ci.yml`)** — Automated checks on every push and pull request to `main` (build, syntax check, and Terraform validation — no deploy steps or AWS secrets).

## Project Structure

```text
serverless-resume-site/
├── .github/
│   └── workflows/
│       └── ci.yml           # GitHub Actions CI (frontend, backend, terraform)
├── backend/
│   ├── count.json           # Local file backing the simulated visitor counter
│   ├── handler.js           # Lambda-style handler function
│   └── server.js            # Zero-dependency local HTTP server (port 8080)
├── frontend/
│   ├── src/                 # React components, styles, and resume data
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
├── infra/
│   ├── main.tf              # S3, DynamoDB, IAM, Lambda, API Gateway HTTP API v2
│   ├── providers.tf         # Terraform & AWS provider versions (no remote backend)
│   └── variables.tf         # Configurable project name and region
├── architecture.md          # Architecture overview and diagram
└── README.md
```

## Run Locally

Start the backend and frontend in two separate terminals:

### 1. Backend (visitor counter API)

```bash
node backend/server.js
```

Serves `http://localhost:8080/views` (`GET` or `POST`) and increments the count stored in `backend/count.json`.

### 2. Frontend (resume site)

```bash
npm --prefix frontend install
npm --prefix frontend run dev
```

Open the local URL printed by Vite to view the site.

> **Offline fallback:** If the backend is stopped or unreachable, the resume site still loads normally and displays `Views unavailable (offline mode)` in the footer instead of failing.

## Offline Validation & CI

You can run the same checks locally that CI runs — no AWS credentials or Docker required:

```bash
# Frontend: clean install and production build
npm --prefix frontend ci && npm --prefix frontend run build

# Backend: JavaScript syntax check (zero dependencies)
node --check backend/handler.js backend/server.js

# Terraform: format check, offline init, and config validation
terraform -chdir=infra fmt -check
terraform -chdir=infra init -backend=false -input=false
terraform -chdir=infra validate
```

[`.github/workflows/ci.yml`](./.github/workflows/ci.yml) runs these three checks as independent jobs (`frontend`, `backend`, `terraform`) automatically on every `push` and `pull_request` to `main`.
