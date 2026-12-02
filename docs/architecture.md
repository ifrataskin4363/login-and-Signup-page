# VYORA AI — System Architecture

## High-Level Data Flow

```text
React + TypeScript Frontend (Vercel)
        │
        │ HTTPS / REST JSON (+ Bearer Auth Token)
        ▼
FastAPI Backend (Render)
  ├── Auth & Security Layer (bcrypt + JWT + Pydantic validation)
  ├── Conversation Service ────► PostgreSQL Database (Users, Conversations, Messages, Settings)
  └── Modular AI Service ──────► Google Gemini API (Server-side secret GEMINI_API_KEY)
```

## Repository Structure

- **`frontend/`**: Vite + React + TypeScript + Tailwind CSS application.
  - `src/components/`: Reusable UI (`common/`), page shells (`layout/`), navigation (`navigation/`), dashboard widgets (`dashboard/`), and auth components.
  - `src/pages/`: Route views (`Login`, `Signup`, `ForgotPassword`, `Dashboard`, `NotFound`, plus upcoming `Chat`, `History`, `Profile`, `Settings`).
  - `src/features/`: Domain-organized modules (`authentication/`, `ai-assistant/`, `conversations/`, `profile/`, `settings/`).
  - `src/services/`: Typed HTTP API client (`api.ts`) communicating with FastAPI.
  - `src/constants/`: Design tokens (`designTokens.ts`), routes (`routes.ts`), and app metadata (`app.ts`).
- **`backend/`**: Python + FastAPI + SQLAlchemy + Pydantic REST API.
  - `app/api/routes/`: Route handlers (`auth.py`, `users.py`, `chat.py`, `conversations.py`, `health.py`).
  - `app/core/`: App settings (`config.py`) and password/JWT utilities (`security.py`).
  - `app/database/`: Engine & session management (`connection.py`, `base.py`).
  - `app/models/` & `app/schemas/`: SQLAlchemy ORM tables and Pydantic validation schemas.
  - `app/services/`: Modular LLM provider layer (`ai_service.py`) and DB workflows (`conversation_service.py`).
- **`docs/`**: Architecture notes, project overview, API documentation, and milestone roadmap.

## Auth Integration Plan
Your completed Milestone 01 pages (`Login.tsx`, `Signup.tsx`, `ForgotPassword.tsx`) stay intact visually. In Milestone 06, `AuthContext.tsx` switches from client-side demo storage to calling FastAPI's `/api/auth/*` endpoints via `frontend/src/services/`.
