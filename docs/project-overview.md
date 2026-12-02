# VYORA AI — Project Overview

## Vision
**VYORA AI** is a full-stack **Productivity & Developer AI Assistant** built to help developers, students, and technical teams brainstorm solutions, write and debug code, generate structured markdown documentation, and manage persistent AI conversations inside a clean, fast, secure workspace.

## Target Audience
- Software developers & engineering students looking for a clean, code-friendly AI workspace
- Builders and technical writers who need persistent, searchable conversation threads
- Teams valuing strong authentication, privacy, and clear separation between client UI and AI API keys

## Core Modules
1. **Authentication Module (Milestone 01 + 06):** Secure signup, login, password hashing, session/JWT management, protected routes, and clean logout.
2. **Productivity Dashboard (Milestone 03):** Sidebar navigation, welcome overview, quick AI developer prompts, and recent conversation cards.
3. **AI Assistant Interface (Milestone 07):** Multi-turn chat UI with Markdown & code-block rendering, copy code/response, regenerate, and new chat.
4. **Gemini AI Backend Integration (Milestone 04 & 08):** FastAPI service layer isolating Google Gemini API keys on the server with input validation, timeouts, and provider abstraction.
5. **Conversation History & Persistence (Milestone 05 & 09):** PostgreSQL storage for user-owned threads and ordered messages (`create`, `list`, `rename`, `delete`, `search`).
6. **Profile & Settings (Milestone 10):** Account profile updates, password change, appearance/theme preferences, and safe account controls.
