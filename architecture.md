# Architecture — Serverless Resume Site with CI/CD

> **Project status:** Built and verified locally with automated CI checks. **Not yet deployed to AWS** — Terraform definitions in [`infra/`](./infra/) are ready to apply when you configure AWS credentials.

## Overview

This project is a static React/Vite resume website paired with a serverless visitor counter API. Every layer has a **local simulation** so you can develop and test offline, plus a matching **target AWS architecture** defined as Infrastructure as Code with **Terraform** and validated on every push/PR by **GitHub Actions**.

## Architecture Diagram

```mermaid
flowchart LR
    Browser["Visitor Browser"] --> S3["S3 Static Website<br/>(frontend/dist/)"]
    Browser --> APIGW["API Gateway HTTP API v2<br/>(GET /views)"]
    APIGW --> Lambda["AWS Lambda<br/>(backend/handler.js)"]
    Lambda --> DDB["DynamoDB<br/>(PAY_PER_REQUEST, key: id)"]
    Lambda --> Logs["CloudWatch Logs<br/>(14-day retention)"]

    Dev["Developer"] -->|Push / PR to main| GHA["GitHub Actions<br/>(.github/workflows/ci.yml)"]
    GHA --> Checks["Lint, Build, Unit Test,<br/>Terraform Validate, Trivy Scan"]
```

## Request Flow: Target AWS vs. Local Simulation

The frontend component ([`VisitorCounter.jsx`](./frontend/src/components/VisitorCounter.jsx)) calls `import.meta.env.VITE_API_URL || 'http://localhost:8080/views'` and expects `{ "count": <number> }`.

| Layer | Target AWS (Terraform in `infra/`) | Local Simulation |
| :--- | :--- | :--- |
| **Browser / Frontend** | S3 static website hosting (`frontend/dist/`, `index.html`) | Vite dev server (`http://localhost:5173`) |
| **HTTP Endpoint** | API Gateway HTTP API v2 (`GET /views`, auto-deploy `$default` stage, CORS enabled) | Node.js `http` server ([`server.js`](./backend/server.js), `http://localhost:8080/views`, `GET`/`POST`/`OPTIONS`) |
| **Compute** | AWS Lambda (`nodejs20.x`, handler `handler.handler`, `TABLE_NAME` env var, minimal IAM role) | Direct local `handler()` call in [`handler.js`](./backend/handler.js) |
| **Persistence** | Amazon DynamoDB (`PAY_PER_REQUEST`, hash key `id` of type `S`) | Local JSON file ([`count.json`](./backend/count.json)) |

> **Note:** [`backend/handler.js`](./backend/handler.js) currently persists to `backend/count.json` for zero-dependency offline execution. Swap its storage read/write to DynamoDB (using `process.env.TABLE_NAME` and hash key `id`) before packaging it for live AWS Lambda deployment.

## CI/CD & Security Checks

On every `push` and `pull_request` to `main`, [`.github/workflows/ci.yml`](./.github/workflows/ci.yml) runs three fast jobs with **no AWS credentials** and **no Docker builds**:

| Job | Working Directory | Checks Run |
| :--- | :--- | :--- |
| **`frontend`** | `frontend/` | `npm ci`, `npm run lint` (`oxlint`), `npm run build` (`vite build`) |
| **`backend`** | repo root | `node --check backend/handler.js`, `node --check backend/server.js`, `node --test backend/handler.test.js` |
| **`terraform`** | `infra/` | `terraform fmt -check`, `terraform init -backend=false -input=false`, `terraform validate`, and Trivy IaC config scan (`aquasecurity/trivy-action` pinned to commit SHA for `v0.35.0`, `scan-type: 'config'`, `scan-ref: './infra'`, `format: 'table'`, `severity: 'HIGH,CRITICAL'`, `exit-code: '0'`) |

Trivy runs with `exit-code: '0'` so findings are reported clearly in the table output without failing CI on expected offline-demo warnings (for example, S3 public-read hosting prior to adding CloudFront or permissive demo CORS).

## Repo Layout

```text
serverless-resume-site/
├── .github/workflows/ci.yml   # GitHub Actions CI checks (frontend, backend, terraform + Trivy)
├── architecture.md            # This document
├── backend/
│   ├── count.json             # Local visitor count storage
│   ├── handler.js             # Lambda-style handler returning { statusCode, headers, body }
│   ├── handler.test.js        # Zero-dependency unit test (node:test + node:assert/strict)
│   └── server.js              # Local HTTP server exposing /views on port 8080
├── frontend/                  # React + Vite + Tailwind CSS resume app
└── infra/
    ├── main.tf                # S3, DynamoDB, IAM, CloudWatch Logs, Lambda, API Gateway HTTP API v2
    ├── providers.tf           # Terraform >= 1.5.0, AWS provider ~> 5.0 (local state)
    └── variables.tf           # project_name and aws_region (default: us-east-1)
```

## AWS Deployment Runbook (When Ready)

1. **Configure AWS credentials:** Authenticate the AWS CLI locally (`aws configure` or `AWS_ACCESS_KEY_ID` / `AWS_SECRET_ACCESS_KEY` / `AWS_REGION` env vars). Choose a globally unique `project_name` (the S3 bucket name will be `<project_name>-frontend`) and target `aws_region` (default `us-east-1`).
2. **Prepare & package `backend/handler.js`:** Update `handler.js` to read/update the DynamoDB table named by `process.env.TABLE_NAME` (hash key `id`), then package it into `backend/handler.zip` (matching `filename` in [`infra/main.tf`](./infra/main.tf#L161)):
   ```sh
   zip -j backend/handler.zip backend/handler.js
   ```
   *(Optionally uncomment `source_code_hash` in `infra/main.tf` so Terraform detects future zip changes automatically.)*
3. **Provision infrastructure with Terraform:** Inside `infra/`, run:
   ```sh
   cd infra
   terraform init
   terraform plan -var="project_name=<your-unique-project-name>"
   terraform apply -var="project_name=<your-unique-project-name>"
   ```
   Save the printed outputs: `frontend_bucket_name`, `frontend_website_endpoint`, `dynamodb_table_name`, and `views_api_url`.
4. **Build frontend with `VITE_API_URL`:** Set `VITE_API_URL` to the `views_api_url` Terraform output and build `frontend/dist/`:
   ```sh
   cd frontend
   VITE_API_URL="<views_api_url>" npm run build
   ```
   *(On Windows PowerShell: `$env:VITE_API_URL="<views_api_url>"; npm run build`)*
5. **Upload `frontend/dist/` to S3:** Sync the built static assets to the bucket reported by `frontend_bucket_name`:
   ```sh
   aws s3 sync frontend/dist/ s3://<frontend_bucket_name> --delete
   ```
6. **Verify live site:** Open the `frontend_website_endpoint` URL in a browser and confirm the resume renders and the visitor counter increments via `views_api_url`.

> **Optional production hardening:** Add CloudFront (for HTTPS, caching, and a custom domain) and then re-enable all four flags on `aws_s3_bucket_public_access_block.frontend`, narrow API Gateway `allow_origins` to your domain, and configure a remote Terraform state backend.

## Milestones

- [x] Build static React/Vite resume frontend (`frontend/`)
- [x] Build local Lambda-style visitor counter (`backend/handler.js`, `backend/server.js`, `backend/count.json`)
- [x] Define AWS infrastructure in Terraform (`infra/`) and validate offline
- [x] Add zero-dependency backend unit test (`backend/handler.test.js`) and CI checks with linting and Trivy IaC scan (`.github/workflows/ci.yml`)
- [ ] Update `backend/handler.js` for DynamoDB, configure AWS credentials, and run `terraform apply`
- [ ] Upload `frontend/dist/` to S3 with `VITE_API_URL` set to the deployed API Gateway URL
- [ ] Add CloudFront CDN and custom domain (optional)
