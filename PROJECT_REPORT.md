# Project Report — Serverless Resume Site

> **Current status:** Built and validated locally with automated GitHub Actions CI and Terraform IaC scanning. **Not yet deployed to AWS** — all cloud resources are defined in [`infra/`](./infra/) and ready to apply when AWS credentials are configured.

## 1. Project Goal

Build a clean, portfolio-ready **serverless resume website with a visitor counter**, Infrastructure as Code (Terraform), and automated CI/CD checks — **developed and validated local-first at zero cloud cost** before deploying to AWS.

## 2. Architecture & Local Mapping

The repository pairs each target AWS service in [`infra/main.tf`](./infra/main.tf) with an offline, zero-cost local equivalent so the full request flow can be developed, tested, and verified without an AWS account:

| Layer | Local Simulation | Target AWS (`infra/main.tf`) |
| :--- | :--- | :--- |
| **Frontend** | React + Vite + Tailwind CSS (`http://localhost:5173`) | S3 static website hosting (`frontend/dist/`, `index.html`) |
| **API Layer** | Node.js built-in `http` server ([`backend/server.js`](./backend/server.js), `http://localhost:8080/views`) | API Gateway HTTP API v2 (`GET /views`, auto-deploy `$default` stage, CORS enabled) |
| **Compute** | Direct `handler()` invocation in [`backend/handler.js`](./backend/handler.js) | AWS Lambda (`nodejs20.x`, handler `handler.handler`, `TABLE_NAME` env var, least-privilege IAM role) |
| **Database** | Local JSON file ([`backend/count.json`](./backend/count.json)) | Amazon DynamoDB (`PAY_PER_REQUEST`, hash key `id` of type `S`) |
| **Testing** | Built-in `node:test` + `node:assert/strict` ([`backend/handler.test.js`](./backend/handler.test.js)) | Same handler contract validated on every CI run |

For full diagrams and the step-by-step deployment checklist, see [`architecture.md`](./architecture.md).

## 3. Key Engineering Decisions

- **No `Dockerfile` for a serverless static/Lambda app:** The frontend compiles to static assets (`frontend/dist/`) served by S3, and the backend is a single-file Node.js handler (`backend/handler.js`) targeting the managed Lambda `nodejs20.x` runtime. Skipping Docker eliminates unnecessary container overhead, keeps the repo minimal, and makes both local runs and CI fast.
- **Zero npm packages in `backend/`:** The API server, handler, and unit test rely exclusively on Node.js built-ins (`http`, `fs`, `path`, `node:test`, `node:assert/strict`). This removes third-party supply-chain risk in the backend, keeps future Lambda zip packages tiny, and avoids `npm install` steps in the backend CI job.
- **Graceful offline fallback in [`VisitorCounter.jsx`](./frontend/src/components/VisitorCounter.jsx):** The component reads `import.meta.env.VITE_API_URL || 'http://localhost:8080/views'`, checks both `response.ok` and `typeof data?.count === 'number'`, guards against stale state updates after unmount with an `isActive` flag, and displays `Views unavailable (offline mode)` if the API is unreachable — so the resume always renders cleanly without errors.
- **Safe count test isolation:** [`backend/handler.test.js`](./backend/handler.test.js) backs up the raw content of `backend/count.json`, runs two calls to `handler()` asserting HTTP `200`, `Content-Type: application/json`, and an exact `+1` increment, and restores `count.json` in a `finally` block so tests never leave dirty state.
- **Supply-chain-safe CI action pinning:** `aquasecurity/trivy-action` is pinned to the verified immutable commit SHA for `v0.35.0` (`57a97c7e7821a5776cebc9bb87c984fa69cba8f1`) instead of a mutable tag, avoiding broken/compromised tag issues.

## 4. CI/CD & Security

[`.github/workflows/ci.yml`](./.github/workflows/ci.yml) runs **3 parallel jobs** on every `push` and `pull_request` to `main` with no AWS credentials and no Docker builds:

1. **`frontend`** (Node 22, `frontend/`): Runs `npm ci`, `npm run lint` (`oxlint`), and `npm run build` (`vite build`).
2. **`backend`** (Node 22, repo root): Runs `node --check backend/handler.js`, `node --check backend/server.js`, and `node --test backend/handler.test.js`.
3. **`terraform`** (`infra/`): Runs `terraform fmt -check`, `terraform init -backend=false -input=false`, `terraform validate`, and a Trivy IaC config scan (`scan-type: 'config'`, `scan-ref: './infra'`, `format: 'table'`, `severity: 'HIGH,CRITICAL'`, `exit-code: '0'`) to surface misconfigurations without blocking on expected offline-demo warnings (e.g., S3 public-read hosting before CloudFront is added).

## 5. Resume Bullet Points (Ready to Paste)

- Built a **local-first serverless resume application** using React, Vite, Tailwind CSS, and a **zero-dependency Node.js** visitor counter API (`http`, `fs`, `node:test`) with graceful offline fallback, mirroring an S3 + API Gateway HTTP API v2 + Lambda + DynamoDB architecture at zero cloud cost.
- Authored modular **Terraform IaC** (`infra/`) defining S3 static hosting, DynamoDB (`PAY_PER_REQUEST`), least-privilege IAM, CloudWatch Logs (14-day retention), AWS Lambda (`nodejs20.x`), and API Gateway HTTP API v2 (`GET /views`), validated offline with `terraform fmt` and `terraform validate`.
- Implemented a **3-job GitHub Actions CI pipeline** automating frontend linting/builds (`oxlint`, Vite), zero-dependency backend unit tests (`node --test`), Terraform validation, and SHA-pinned **Trivy IaC security scanning** on every push and pull request.
