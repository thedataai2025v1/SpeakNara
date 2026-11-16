# SpeakNara

[![CI](https://github.com/thedataai2025v1/SpeakNara/actions/workflows/ci.yml/badge.svg)](https://github.com/thedataai2025v1/SpeakNara/actions/workflows/ci.yml)

AI-powered Lak public speaking coach, similar to Yoodli.

---

## Quick start (local development)

### Prerequisites
- **Python 3.12+** (with **pip**)
- **Node.js 18+** (with npm)
- `.env` files in `backend/` and `frontend/` (copy from `.env.example` / `.env.example.local` and fill in values — see [Environment setup](#environment-setup) below)

### 1. Backend

```bash
cd backend
python -m venv .venv                  # first time only

# Activate the virtual environment:
#   Command Prompt:  .venv\Scripts\activate.bat
#   PowerShell:      .\.venv\Scripts\Activate.ps1

pip install -r requirements.txt       # first time only

# Set PYTHONPATH so the `backend` package can be found:
#   Command Prompt:  set PYTHONPATH=%CD%\..
#   PowerShell:      $env:PYTHONPATH = ".."
#   macOS / Linux:   export PYTHONPATH=..

python -m uvicorn main:app --reload --port 8000
```

> **Why set `PYTHONPATH`?** The code imports `backend.*` (e.g., `from backend.core.settings import settings`). When you `cd` into `backend/`, Python needs the parent directory on its path to find the `backend` package.

The API runs at **http://localhost:8000**.

### 2. Frontend

In a second terminal:

```bash
cd frontend
npm install                            # first time only
npm run dev                            # starts at http://localhost:3000
```

### 3. Practice modes available

| Route | Mode | Description |
|---|---|---|
| `/table-topics` | Table Topics | Random topic + 3 keywords, 60 s limit |
| `/storytelling` | Storytelling | Random theme + 3 keywords, 90 s limit |
| `/impromptu` | Impromptu | Your own keywords + custom time limit (30–180 s) |
| `/prepared-speech` | Prepared Speech | Paste speech text, record delivery, get feedback |
| `/youtube` | YouTube Evaluation | Evaluate a YouTube video with AI feedback |
| `/history` | Session History | Review all your past speaking evaluations |

### 4. Test backend endpoints (from a third terminal)

```bash
# Table Topics
curl -X POST http://localhost:8000/api/v1/table-topics/generate

# Storytelling
curl -X POST http://localhost:8000/api/v1/storytelling/generate

# Prepared Speech
curl -X POST http://localhost:8000/api/v1/prepared-speech/generate

# YouTube (requires a video URL in the body)
# curl -X POST http://localhost:8000/api/v1/youtube/transcribe -H "Content-Type: application/json" -d '{"url": "https://www.youtube.com/watch?v=..."}'

# Health check
curl http://localhost:8000/health
```

### 5. Run automated tests

```bash
# Backend (activate venv first)
cd backend
python -m pytest -v

# Frontend unit tests (vitest)
cd frontend
npm run test

# Frontend lint
cd frontend
npm run lint

# E2E tests (Playwright)
cd frontend
npx playwright install chromium       # first time only
npx playwright test
```

### Environment setup

#### Backend `backend/.env`

```env
# Get from Supabase Dashboard → Project Settings → API
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_KEY=sb_secret_...

# JWT Secret (required for auth)
# Supabase Dashboard → Project Settings → API → JWT Secret
SUPABASE_JWT_SECRET=your-jwt-secret-here

# Euron AI API
EURI_API_KEY=euri-...
LLM_MODEL=claude-sonnet-5-5
LLM_BASE_URL=https://api.euron.one/api/v1/euri
```

#### Frontend `frontend/.env.local`

```env
# Get from Supabase Dashboard → Project Settings → API
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_...
```

> **Tip:** The `SUPABASE_SERVICE_KEY` (secret, for backend only) and `NEXT_PUBLIC_SUPABASE_ANON_KEY` (public, for frontend) both come from the same Supabase project API settings page.

---
