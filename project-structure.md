# Project Structure — Serverless Resume Site

Generated on `2026-12-24` (excluding internals of `.git/`, `frontend/node_modules/`, and `frontend/dist/`).

```text
serverless-resume-site/
├── .git/                           # (contents omitted)
├── .github/
│   └── workflows/                  # (empty — CI/CD workflows planned)
├── backend/                        # (empty — Day 3 Lambda/API planned)
├── frontend/
│   ├── dist/                       # (build output, contents omitted)
│   ├── node_modules/               # (installed dependencies, contents omitted)
│   ├── src/
│   │   ├── components/
│   │   │   ├── ArchitectureSection.jsx
│   │   │   ├── AtsPrintView.jsx
│   │   │   ├── CaseStudyModal.jsx
│   │   │   ├── ContactDrawer.jsx
│   │   │   ├── ExperienceSection.jsx
│   │   │   ├── ExportModal.jsx
│   │   │   ├── Footer.jsx          # includes Day 3 visitor-counter slot
│   │   │   ├── Header.jsx
│   │   │   ├── HeroSection.jsx
│   │   │   ├── StackCredentialsSection.jsx
│   │   │   └── Toast.jsx
│   │   ├── data/
│   │   │   └── resume.js           # Shrey Varsani resume data
│   │   ├── App.jsx
│   │   ├── index.css               # Tailwind CSS v4 theme + print styles
│   │   └── main.jsx
│   ├── .gitignore
│   ├── .oxlintrc.json
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── README.md
│   └── vite.config.js
├── infra/                          # (empty — Terraform IaC planned)
├── .gitignore
├── architecture.md
└── project-structure.md
```
