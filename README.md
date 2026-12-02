# 🛡️ VYORA AI — Productivity & Developer AI Assistant Platform

> **An intelligent full-stack AI workspace built with React, TypeScript, Tailwind CSS, FastAPI, PostgreSQL, and Google Gemini.**

VYORA AI combines a responsive white-and-royal-blue authentication experience with a modular full-stack architecture designed for developers, engineering students, and builders.

---

## 📌 Current Development Status

| Milestone | Module | Status |
| :--- | :--- | :--- |
| **01** | Authentication Module (Login, Signup, Forgot Password, Validation, Protected Routes) | **Completed (Frontend UI + Client/Supabase Auth)** |
| **02** | Full-Stack Project Architecture (`frontend/`, `backend/`, `docs/`, Design Tokens, API Client) | **Completed** |
| **03** | VYORA AI Dashboard UI | Next |
| **04–12** | FastAPI Backend, PostgreSQL, Server Auth, Gemini AI Chat, History, Profile, Settings, Testing & Deploy | Planned |

---

## ✨ Implemented Features (Milestones 01 & 02)

- **White & Royal Blue Design System**: Frosted glassmorphism, responsive grids, custom Tailwind `brand-*` tokens, and centralized `designTokens.ts`.
- **Authentication UI & Validation**:
  - `Login` with email/password validation, 7-day remember-me option, and demo autofill (`alex@vyora.io` / `Password123!`).
  - `Signup` with real-time 5-bar `PasswordStrength` checklist, confirm-password matching, and `TermsModal`.
  - `ForgotPassword` recovery UI and `ProtectedRoute` guard.
- **Full-Stack Monorepo Layout**: Clean separation between React `frontend/`, Python FastAPI `backend/`, and architecture `docs/`.
- **Vercel Ready**: `frontend/vercel.json` configured with SPA fallback rewrites.

---

## 📂 Project Architecture

```text
c:\login and signup page\
├── frontend/                   # React 19 + TypeScript + Vite + Tailwind CSS
│   ├── public/
│   ├── src/
│   │   ├── components/         # UI components + layout/navigation/dashboard/common folders
│   │   ├── constants/          # designTokens.ts, routes.ts, app.ts
│   │   ├── context/            # AuthContext.tsx
│   │   ├── features/           # Domain folders (authentication, ai-assistant, conversations, profile, settings)
│   │   ├── hooks/              # useAuth.ts
│   │   ├── lib/                # supabase.ts
│   │   ├── pages/              # Login, Signup, ForgotPassword, Dashboard, NotFound
│   │   ├── routes/             # ProtectedRoute.tsx
│   │   ├── services/           # api.ts (typed FastAPI HTTP client)
│   │   ├── types/              # auth.ts, common.ts
│   │   └── utils/              # validators.ts, formatters.ts
│   ├── .env.example
│   ├── vercel.json
│   └── package.json
├── backend/                    # Python + FastAPI + SQLAlchemy + Gemini (Milestones 04–10)
│   ├── app/
│   │   ├── api/routes/
│   │   ├── core/
│   │   ├── database/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   ├── middleware/
│   │   └── utils/
│   └── .env.example
├── docs/                       # project-overview.md, architecture.md, development-roadmap.md, api-documentation.md
├── .gitignore
└── README.md
```

---

## 🚀 Quick Start (Local Frontend)

From the project root (`c:\login and signup page`) in **Windows PowerShell**:

```powershell
cd frontend
npm.cmd install
npm.cmd run dev
```

Open **[http://localhost:5173](http://localhost:5173)** in your browser.

### Demo Login Credentials
- **Email:** `alex@vyora.io`
- **Password:** `Password123!`
- *(Or click **Autofill** inside the Sign In card.)*

---

## 📜 Available Frontend Scripts (`frontend/`)

| Command (PowerShell) | Action |
| :--- | :--- |
| `npm.cmd run dev` | Starts Vite development server (`http://localhost:5173`) |
| `npm.cmd run build` | Runs TypeScript check (`tsc -b`) and builds `frontend/dist/` |
| `npm.cmd run lint` | Runs Oxlint across frontend source files |
| `npm.cmd run preview` | Previews the production build locally |

---

## 🌐 Deployment Notes (Vercel Frontend)

When importing this repository on [Vercel](https://vercel.com):
1. Set **Root Directory** to **`frontend`**.
2. Framework Preset: **Vite** (`npm run build`, output directory `dist`).
3. Add environment variables from `frontend/.env.example` as needed.

---

## 🛡️ License

MIT License. Built progressively following software engineering milestones.
