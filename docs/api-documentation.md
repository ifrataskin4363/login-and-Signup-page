# VYORA AI — API Documentation (Planned Contract)

This specification defines the REST API endpoints that will be implemented progressively across **Milestones 04–10** in FastAPI (`backend/app/api/routes/`).

Base URL (Local Development): `http://localhost:8000/api`

---

## 1. Health Check (Milestone 04)
- `GET /api/health`
  - **Auth:** Public
  - **Response (`200 OK`):**
    ```json
    {
      "status": "ok",
      "service": "vyora-ai-api"
    }
    ```

## 2. Authentication (Milestone 06)
- `POST /api/auth/signup` — Register a new user with hashed password (`bcrypt`)
- `POST /api/auth/login` — Authenticate credentials and issue access token
- `POST /api/auth/logout` — Revoke or clear active session
- `GET /api/auth/me` — Return currently authenticated user profile

## 3. Users (Milestone 06 & 10)
- `GET /api/users/me` — Fetch authenticated user details
- `PUT /api/users/me` — Update display name or avatar URL

## 4. AI Chat (Milestone 08)
- `POST /api/chat/message`
  - **Auth:** Required (`Authorization: Bearer <token>`)
  - **Purpose:** Validates prompt input, persists user message, calls server-side `ai_service.py` (Google Gemini), persists assistant response, and returns structured payload.

## 5. Conversations (Milestone 09)
- `GET /api/conversations` — List conversations owned by the authenticated user
- `POST /api/conversations` — Create a new conversation thread
- `GET /api/conversations/{id}` — Retrieve messages inside a user-owned conversation
- `PATCH /api/conversations/{id}` — Rename conversation title
- `DELETE /api/conversations/{id}` — Delete user-owned conversation

## 6. Settings (Milestone 10)
- `GET /api/settings` — Retrieve user theme & workspace preferences
- `PUT /api/settings` — Save user preferences to PostgreSQL
