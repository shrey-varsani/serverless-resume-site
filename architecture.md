# Architecture — Serverless Resume Site with CI/CD

> **Project #1:** Your resume as a live website hosted on cloud storage and a CDN, featuring a serverless visitor counter and automated CI/CD deployments.

## Overview

This project hosts a static resume website on object storage behind a global Content Delivery Network (CDN), paired with a serverless visitor counter API backed by a managed NoSQL database. All cloud infrastructure is defined with **Terraform**, and deployments are automated through **GitHub Actions**.

## Architecture & Workflow Diagram

```mermaid
flowchart LR
    Dev["Developer"] -->|Push| GH["GitHub"]
    GH --> GHA["GitHub Actions<br/>(CI/CD Pipeline)"]

    subgraph IaC["Infrastructure as Code"]
        TF["Terraform<br/>Provisions all cloud resources"]
    end

    TF --> GHA

    subgraph Hosting["Hosting & CDN"]
        S3["S3 / Cloud Storage<br/>with CDN (CloudFront)"] -->|Serve| Site["Static Resume Site<br/>(HTML / CSS / JS)"]
    end

    subgraph Counter["Visitor Counter"]
        JS["JS Frontend"] --> API["API<br/>(API Gateway +<br/>Lambda / Cloud Functions)"] --> DB["Database<br/>(DynamoDB / Firestore)"]
    end

    GHA --> S3
    GHA --> JS
```

## Component Breakdown

### 1. Source Control & CI/CD
- **Developer → GitHub:** Code, resume content, and infrastructure changes are pushed to this GitHub repository.
- **GitHub Actions (CI/CD Pipeline):** Automates provisioning, validation, asset deployment to object storage, CDN invalidation (when applicable), and backend/API deployment whenever changes are pushed.

### 2. Infrastructure as Code (IaC)
- **Terraform:** Declaratively defines and provisions all cloud resources (object storage bucket, CDN distribution, DNS/custom domain, serverless function, API Gateway, database table, and IAM permissions) so environments are reproducible and version-controlled.

### 3. Hosting & CDN
- **AWS S3 / Cloud Storage + CloudFront CDN:** Stores the static site assets and serves them globally with low latency and caching via the CDN (optionally with a custom domain).
- **Static Resume Site (HTML / CSS / JS):** Lightweight frontend presenting the resume content.

### 4. Visitor Counter
- **JS Frontend:** Runs in the visitor's browser when the resume page loads and calls the backend API to retrieve and increment the visit count.
- **API (AWS Lambda / Cloud Functions + API Gateway):** Handles incoming HTTP requests, performs atomic counter updates against the database, and returns the updated count.
- **Database (Amazon DynamoDB / Firestore):** Persists the visitor counter value reliably with serverless scaling.

## Runtime & Deployment Flows

1. **Deployment Flow:**
   1. Developer pushes updates to **GitHub**.
   2. **GitHub Actions** runs the CI/CD pipeline using **Terraform**-managed infrastructure.
   3. Updated static files are synced to **S3 / Cloud Storage** and delivered via **CloudFront CDN**; serverless API updates are deployed as needed.
2. **Visitor Request Flow:**
   1. A visitor loads the **Static Resume Site (HTML/CSS/JS)** served through **CloudFront CDN** from **S3 / Cloud Storage**.
   2. The **JS Frontend** sends a request to the **API Gateway** endpoint.
   3. **Lambda / Cloud Functions** updates and reads the count in **DynamoDB / Firestore** and returns it to the frontend for display.

## Tech Stack

| Layer | Technology | Role |
| :--- | :--- | :--- |
| **Hosting** | AWS S3 / Cloud Storage + CloudFront CDN | Hosts and globally distributes static HTML/CSS/JS assets |
| **API** | AWS Lambda / Cloud Functions + API Gateway | Serverless HTTP endpoint for the visitor counter |
| **Database** | Amazon DynamoDB / Firestore | Persistent serverless NoSQL storage for visitor count |
| **IaC** | Terraform (Infrastructure as Code) | Provisions and manages all cloud resources |
| **CI/CD** | GitHub Actions | Automates builds, infrastructure runs, and deployments |

## Key Cloud Skills Demonstrated

Storage, networking, serverless compute, NoSQL persistence, Infrastructure as Code (IaC), and CI/CD combined in one end-to-end project—covering the core cloud engineering fundamentals commonly evaluated in interviews.

## Milestones / Roadmap

- [ ] **Step 1:** Build static resume website (`HTML/CSS/JS`)
- [ ] **Step 2:** Deploy to S3 + CDN (CloudFront / Custom Domain)
- [ ] **Step 3:** Build serverless visitor counter (Lambda + API Gateway + DynamoDB)
- [ ] **Step 4:** Automate provisioning and deployments with Terraform & GitHub Actions
