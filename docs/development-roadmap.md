# VYORA AI — Development Roadmap

| Milestone | Scope | Status |
| :--- | :--- | :--- |
| **01 — Authentication UI** | Responsive white/blue Login, Signup, Forgot Password, validation, PasswordStrength, TermsModal, ProtectedRoute | Completed (Frontend UI) |
| **02 — Project Architecture & Setup** | Monorepo structure (`frontend/`, `backend/`, `docs/`), design tokens, route constants, API wrapper, 404 page, docs | Completed |
| **03 — Dashboard UI** | Sidebar layout, welcome header, Developer & Productivity quick-action prompt cards, responsive navigation | Next |
| **04 — Backend Setup** | FastAPI app initialization, CORS, `/api/health`, Pydantic setup, local Uvicorn run | Pending |
| **05 — Database Integration** | PostgreSQL connection, SQLAlchemy models (`users`, `conversations`, `messages`, `user_settings`), migrations | Pending |
| **06 — Secure Auth Integration** | Server-side password hashing, JWT auth endpoints, connecting existing `Login`/`Signup` UI to FastAPI | Pending |
| **07 — AI Assistant UI** | Interactive chat view, Markdown + code blocks, copy/regenerate, loading & error states | Pending |
| **08 — Gemini API Integration** | Modular backend `ai_service.py` connected to Google Gemini API with rate limiting & timeouts | Pending |
| **09 — Conversation History** | Persistent threads, rename, delete, search, user ownership enforcement | Pending |
| **10 — User Profile & Settings** | Profile editing, password change, appearance preferences persisted to PostgreSQL | Pending |
| **11 — Testing & Optimization** | Frontend/backend integration tests, responsive QA, security checks | Pending |
| **12 — Deployment & Documentation** | Vercel + Render + Hosted Postgres deployment, full API docs, portfolio README | Pending |
