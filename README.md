# NEET Master

A NEET preparation web app for chapter-wise practice, quizzes, streaks, badges, and progress tracking.

**Status:** Phase 1 — React frontend with sample questions and browser storage (no backend yet).

## Project root (important)

Upload / open this folder as the Git repository root:

```
neet prep ai/
├── README.md
├── package.json       ← root scripts (for Vercel)
├── vercel.json        ← Vercel builds frontend/ automatically
├── .gitignore
└── frontend/          ← Vite + React app
    ├── package.json
    └── src/
```

Do **not** upload `node_modules` or `dist` — they are ignored and rebuilt with `npm install` / `npm run build`.

## Run locally

```bash
cd frontend
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

### Other scripts

| Command | Purpose |
|---------|---------|
| `npm run build` | Production build → `frontend/dist` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Lint with oxlint |

## Deploy on Vercel (for phone access)

Your sister can use the site on her phone after you deploy.

### 1. Push to GitHub

If this folder is already a git repo linked to GitHub, commit your latest changes and push (see commands below).

### 2. Import in Vercel

1. Go to [https://vercel.com](https://vercel.com) and sign in with GitHub.
2. **Add New Project** → import your `NEET-PREP` repository.
3. Configure:
   - **Root Directory:** leave as `.` (repository root) — `vercel.json` already builds `frontend/`
   - Or set Root Directory to `frontend` if you prefer
   - **Framework Preset:** Vite
   - **Build Command:** auto from `vercel.json`
   - **Output Directory:** auto from `vercel.json` (`frontend/dist`)
4. Leave Environment Variables empty for now (no real API keys required).
5. Click **Deploy**.

After deploy, Vercel gives you a URL like `https://your-project.vercel.app`. Open that on her phone.

`frontend/vercel.json` already rewrites routes so React Router pages work on refresh.

## Secrets check

- No real API keys or passwords are stored in this repo.
- `.env.example` only has empty placeholders (`VITE_AI_API_KEY=`).
- Do **not** commit a filled `.env` file.
- Demo auth uses browser `localStorage` only (passwords stay on that device).

## Mobile

The UI is responsive: hamburger menu on small screens, touch-friendly quiz options, and single-column layouts on phones.

## Phase 2 (later)

- Spring Boot + MySQL + JWT
- Connect frontend to real APIs
- Optional AI generation via `VITE_AI_API_KEY`

See `frontend/README.md` for a beginner test checklist.
