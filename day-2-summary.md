# Day 2 Work Summary — Serverless Resume Site

**Date:** `2026-12-24`  
**Focus:** Built the complete static resume frontend (initial layout → editorial Swiss-grid UI), implemented the zero-dependency local-first Visitor Counter API, and wired the React frontend to the backend with graceful offline fallback.

---

## Overview

| Area | Status | Details |
| :--- | :--- | :--- |
| Structured resume data | Committed (`f268a11`) | Separated profile, projects, skills, and education into `frontend/src/data/resume.js` |
| Initial static layout | Committed (`df319ef`) | Semantic React components, IBM Plex Sans, document-style CSS tokens |
| Editorial UI upgrade | Committed (`6969488`) | Tailwind CSS v4 + `lucide-react`, interactive architecture modal, skill filtering, ATS & editorial PDF export, real profile data |
| Local visitor counter API | Committed (`9c1130d`) | Zero-dependency Node.js (`http`, `fs`, `path`) simulating API Gateway + Lambda + DynamoDB + `project-structure.md` |
| Frontend ↔ Backend wiring | Uncommitted (working tree) | Added `VisitorCounter.jsx` and rendered it inside `Footer.jsx` |

---

## Commit Timeline (2026-12-24)

1. **`f268a11`** (`10:39 +0530`) — `feat(frontend): add structured resume data module`
   - Created `frontend/src/data/resume.js` (89 lines) separating content from JSX.
   - Added header info, summary, three cloud/backend projects, categorized skills, and education with explicit TODOs for email, LinkedIn, and unverified repo URLs.

2. **`df319ef`** (`10:42 +0530`) — `Build static resume layout and semantic UI components`
   - Created initial semantic components (`Header`, `Summary`, `Projects`, `Skills`, `Education`, `Footer`), loaded IBM Plex Sans in `frontend/index.html`, and added base styles in `frontend/src/index.css` (9 files, +460 / −2 lines).
   - Reserved a placeholder visitor counter slot in the footer.

3. **`6969488`** (`12:11 +0530`) — `feat(frontend): replace resume UI with new editorial layout and real profile data`
   - Upgraded to the Swiss-grid React + Tailwind CSS v4 UI (23 files, +3,202 / −518 lines).
   - Added only required packages in `frontend/package.json`: `tailwindcss`, `@tailwindcss/vite`, and `lucide-react` (enabled `@tailwindcss/vite` in `frontend/vite.config.js`).
   - Replaced old components (`Education`, `Projects`, `Skills`, `Summary`) with:
     - `HeroSection.jsx`, `ArchitectureSection.jsx` (3-column desktop grid), `ExperienceSection.jsx`, `StackCredentialsSection.jsx`
     - `CaseStudyModal.jsx` (interactive architecture diagrams), `ContactDrawer.jsx`, `ExportModal.jsx`, `AtsPrintView.jsx`, `Toast.jsx`
     - Updated `Header.jsx`, `Footer.jsx` (preserving `data-slot="visitor-counter"`), `App.jsx`, `main.jsx`, `index.css`, `index.html` (Geist, Geist Mono, Outfit fonts + OG/Twitter metadata), and `data/resume.js`
   - Populated real details for Shrey Varsani (BE Computer Engineering, VGEC/GTU, GitHub, and three backend/cloud/DevOps projects), excluding unused export artifacts/dependencies and leaving TODOs for email, LinkedIn, and repo URL verification.

4. **`9c1130d`** (`12:20 +0530`) — `feat: add local-first visitor counter backend and project structure doc`
   - Added 4 files (+130 lines) without installing any npm packages or touching `frontend/`, `infra/`, or `.github/`:
     - `backend/count.json` — Local stand-in for DynamoDB (committed at `count: 4`; updated to `count: 6` during local testing).
     - `backend/handler.js` — Exports AWS Lambda–style `async handler()` returning `{ statusCode, headers, body }`; reads/validates/increments `count.json` and returns a `500` JSON response with CORS headers on missing or invalid data.
     - `backend/server.js` — Minimal HTTP server on port `8080` exposing `GET /views` and `POST /views`, `OPTIONS` CORS preflight (`204`), `404` JSON for unmatched routes/methods, and logging `Visitor counter running at http://localhost:8080/views`.
     - `project-structure.md` — Generated repository structure reference.

---

## Uncommitted Working-Tree Changes (Task 2.4)

| File | Change | Summary |
| :--- | :--- | :--- |
| `frontend/src/components/VisitorCounter.jsx` | Added | Fetches `import.meta.env.VITE_API_URL \|\| 'http://localhost:8080/views'` once on mount via plain `useState`, `useEffect`, and `fetch`. Displays `Loading views…`, then `Live visitor count: <number>` in `#0B5CAD` on success, or `Views unavailable (offline mode)` on any network/HTTP/parse failure. Uses an `isActive` cleanup flag to avoid post-unmount state updates. |
| `frontend/src/components/Footer.jsx` | Modified | Imports and renders `<VisitorCounter />` inside the `visitor-counter-slot` span while keeping the optional `visitorCounter` prop override intact. |
| `backend/count.json` | Modified | Incremented from `4` to `6` during local runs. |

---

## Verification Performed

- **Backend (`backend/handler.js` & `backend/server.js`):**
  - Confirmed `node backend/server.js` prints `Visitor counter running at http://localhost:8080/views`.
  - Exercised the `server.js` request listener and `handler()` directly in-process (Node.js `v22.17.0`; live loopback TCP was blocked by the sandbox with `EACCES`):
    - `GET /views` → `200`, `Content-Type: application/json`, `Access-Control-Allow-Origin: *`, `{"count":1}`
    - `POST /views` → `200`, `{"count":2}`
    - `OPTIONS /views` → `204` with CORS `Allow-Origin`, `Allow-Methods`, and `Allow-Headers`
    - `GET /unknown` & `PUT /views` → `404` JSON `{"error":"Not Found"}`
    - Missing or non-numeric `count.json` → `500` JSON with CORS headers
- **Frontend (`frontend/`):**
  - `npm --prefix frontend run lint` (`oxlint`) → **0 errors** (2 pre-existing warnings in unrelated files: `ContactDrawer.jsx`, `CaseStudyModal.jsx`).
  - `npm --prefix frontend run build` (`vite build`) → succeeded (`dist/assets/index-ZUPs3T4c.js`, 1673 modules, 851ms).

---

## Current Repository Layout

```text
serverless-resume-site/
├── .github/workflows/        # Empty — CI/CD planned
├── backend/
│   ├── count.json            # Local counter store (currently 6)
│   ├── handler.js            # Lambda-style async handler()
│   └── server.js             # Local HTTP server on port 8080
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── index.css
│       ├── main.jsx
│       ├── data/resume.js
│       └── components/
│           ├── ArchitectureSection.jsx
│           ├── AtsPrintView.jsx
│           ├── CaseStudyModal.jsx
│           ├── ContactDrawer.jsx
│           ├── ExperienceSection.jsx
│           ├── ExportModal.jsx
│           ├── Footer.jsx
│           ├── Header.jsx
│           ├── HeroSection.jsx
│           ├── StackCredentialsSection.jsx
│           ├── Toast.jsx
│           └── VisitorCounter.jsx   # Added in Task 2.4 (uncommitted)
├── infra/                    # Empty — Terraform IaC planned
├── architecture.md
├── day-2-summary.md          # This file
└── project-structure.md
```

---

## How to Run Locally

```powershell
# Terminal 1 — Start the local visitor counter API
node backend/server.js

# Terminal 2 — Start the React frontend
cd frontend
npm run dev
```

- Open `http://localhost:5173` — footer displays **`Live visitor count: <number>`** in `#0B5CAD`.
- Stop `node backend/server.js` and refresh — footer gracefully falls back to **`Views unavailable (offline mode)`**.
- Test backend endpoints directly with `curl.exe`:
  ```powershell
  curl.exe -i http://localhost:8080/views
  curl.exe -i -X POST http://localhost:8080/views
  curl.exe -i -X OPTIONS http://localhost:8080/views
  curl.exe -i http://localhost:8080/other
  ```

---

## Pending / Next Steps (Day 3+)

- Commit Task 2.4 (`VisitorCounter.jsx`, `Footer.jsx`, and reset `backend/count.json` if desired).
- Resolve remaining resume data TODOs (email, LinkedIn URL, repo URL verification).
- Provision cloud infrastructure with Terraform inside `infra/` (S3 + CloudFront, DynamoDB, Lambda, API Gateway).
- Swap `fs` persistence in `backend/handler.js` for DynamoDB and set `VITE_API_URL` for the frontend build.
- Add CI/CD workflows inside `.github/workflows/`.
