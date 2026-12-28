# Serverless Resume Site

![CI](https://github.com/shrey-varsani/serverless-resume-site/actions/workflows/ci.yml/badge.svg)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-000000?logo=vercel&logoColor=white)](https://serverless-resume-site.vercel.app)

A portfolio/resume web app paired with a visitor counter API and Terraform infrastructure definitions, built around a **local-first, zero-cost validation workflow**. You can run the app, test the API, build the frontend, and validate the Terraform configuration locally and in CI without an AWS account or deployed cloud resources.

> **Current status:**
> - **Frontend:** Live on Vercel at [serverless-resume-site.vercel.app](https://serverless-resume-site.vercel.app) (visitor counter currently runs in graceful offline mode).
> - **Backend, IaC & CI:** Validated locally and via GitHub Actions (including unit tests and Trivy IaC scanning) at \$0 cost.
> - **AWS Cloud:** Defined in [`infra/`](./infra/) and ready to apply when AWS credentials are configured (not yet deployed to AWS).

## Architecture

See [architecture.md](./architecture.md) for the full design and diagram, and [PROJECT_REPORT.md](./PROJECT_REPORT.md) for engineering decisions and summary bullets. As the codebase exists today:

- **Frontend (`frontend/`)** — React + Vite + Tailwind CSS static resume site deployed on Vercel with SPA rewrites ([`frontend/vercel.json`](./frontend/vercel.json)). On load, `VisitorCounter.jsx` calls `VITE_API_URL` (defaulting to `http://localhost:8080/views`) and falls back to `Views unavailable (offline mode)` when unreachable.
- **Backend (`backend/`)** — Zero-dependency Node.js visitor counter API simulating AWS Lambda + DynamoDB locally. `server.js` exposes `GET` / `POST /views` over Node's built-in `http` module, `handler.js` increments and persists the count in `count.json`, and `handler.test.js` covers the handler with Node's built-in test runner (`node:test`).
- **Infrastructure (`infra/`)** — Terraform definitions for AWS S3 (static website hosting), DynamoDB (on-demand table), CloudWatch Logs + least-privilege IAM role/policy, Lambda (Node.js 20), and API Gateway HTTP API v2 (`GET /views`). No remote backend is configured, so validation runs offline without AWS credentials. An optional [`localstack_override.tf.example`](./infra/localstack_override.tf.example) template is included for local `terraform apply` testing.
- **CI (`.github/workflows/ci.yml`)** — Three parallel GitHub Actions jobs on every push and pull request to `main`: frontend lint + build, backend syntax + unit tests, and Terraform format/validate + SHA-pinned Trivy IaC config scan (no deploy steps or AWS secrets).

## Project Structure

```text
serverless-resume-site/
├── .github/
│   └── workflows/
│       └── ci.yml                          # GitHub Actions CI (frontend, backend, terraform + Trivy)
├── backend/
│   ├── count.json                          # Local file backing the simulated visitor counter
│   ├── handler.js                          # Lambda-style handler function
│   ├── handler.test.js                     # Zero-dependency unit tests (node:test)
│   └── server.js                           # Zero-dependency local HTTP server (port 8080)
├── frontend/
│   ├── src/                                # React components, styles, and resume data
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── vercel.json                         # SPA rewrite rule for Vercel hosting
│   └── vite.config.js
├── infra/
│   ├── localstack_override.tf.example      # Optional LocalStack override template (never auto-loaded)
│   ├── main.tf                             # S3, DynamoDB, IAM, Lambda, API Gateway HTTP API v2
│   ├── providers.tf                        # Terraform & AWS provider versions (no remote backend)
│   └── variables.tf                        # Configurable project name and region
├── .gitignore
├── architecture.md                         # Architecture overview and diagram
├── project-structure.md                    # Detailed folder guide
├── PROJECT_REPORT.md                       # Engineering decisions, CI summary & resume bullets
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

> **Offline fallback:** If the backend is stopped or unreachable, the resume site still loads normally and displays `Views unavailable (offline mode)` instead of failing.

## Offline Validation & CI

Run the same checks locally that CI runs — no AWS credentials or Docker required:

```bash
# Frontend: clean install, lint, and production build
npm --prefix frontend ci && npm --prefix frontend run lint && npm --prefix frontend run build

# Backend: JavaScript syntax checks and unit tests (zero dependencies)
node --check backend/handler.js backend/server.js && node --test backend/handler.test.js

# Terraform: format check, offline init, and config validation
terraform -chdir=infra fmt -check
terraform -chdir=infra init -backend=false -input=false
terraform -chdir=infra validate
```

[`.github/workflows/ci.yml`](./.github/workflows/ci.yml) runs these three checks as independent jobs (`frontend`, `backend`, `terraform`) automatically on every `push` and `pull_request` to `main`. The `terraform` job also runs a SHA-pinned **Trivy IaC config scan** (`severity: HIGH,CRITICAL`, `exit-code: 0`) to surface misconfigurations without blocking on expected pre-CloudFront demo warnings.

## Deployment

### Frontend (Vercel)

The frontend is deployed automatically from `main` at **[serverless-resume-site.vercel.app](https://serverless-resume-site.vercel.app)**:

- **Root Directory:** `frontend`
- **Framework Preset:** `Vite`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **SPA Routing:** Handled by [`frontend/vercel.json`](./frontend/vercel.json)
- **Visitor Counter Env Var:** Leave `VITE_API_URL` unset for offline mode, or set it in Vercel **Settings → Environment Variables** and redeploy once the backend API is live.

### Optional: Local Terraform Testing (LocalStack)

To test `terraform apply` locally at \$0 cost without modifying `providers.tf`, `variables.tf`, or `main.tf`:

1. Copy [`infra/localstack_override.tf.example`](./infra/localstack_override.tf.example) to `infra/override.tf` (already ignored by `.gitignore`).
2. Start LocalStack (`localstack/localstack:4.14.0` requires no auth token; `:latest` requires `LOCALSTACK_AUTH_TOKEN`).
3. Package `backend/handler.js` into `backend/handler.zip`, then run `terraform -chdir=infra init` and `terraform -chdir=infra apply -auto-approve`.
4. Clean up with `terraform -chdir=infra destroy -auto-approve` and delete `infra/override.tf` (and `backend/handler.zip`).

See [`infra/localstack_override.tf.example`](./infra/localstack_override.tf.example) for full details and optional CloudWatch Logs endpoint notes.

## Documentation

- [architecture.md](./architecture.md) — System architecture, data flow, and AWS deployment checklist
- [PROJECT_REPORT.md](./PROJECT_REPORT.md) — Engineering decisions, CI/security summary, and resume-ready bullets
- [project-structure.md](./project-structure.md) — File-by-file directory reference
