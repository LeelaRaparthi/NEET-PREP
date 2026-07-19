# NEET Master — Frontend (Phase 1)

A React practice platform for NEET aspirants. This phase uses **sample questions** and **localStorage** (no database yet). The Spring Boot + MySQL backend comes next.

## How to run

1. Open a terminal in the `frontend` folder:

```bash
cd frontend
npm install
npm run dev
```

2. Open the URL Vite prints (usually http://localhost:5173).

For GitHub + Vercel deployment steps, see the root `README.md`.

## How to test (beginner checklist)

### 1. Landing page
- Open the home page.
- Check the **NEET Master** brand, hero text, and feature cards.
- Click **Start Practicing** → should go to Register (if logged out).

### 2. Register & Login
- Go to **Register**, fill Name, Email, Password, Confirm Password.
- After register you should land on the **Dashboard**.
- Click **Logout**, then **Login** with the same email/password.

**Admin access (demo):** register with email `admin@neetmaster.com` to get the Admin role and see `/admin`.

### 3. Quiz flow
1. Dashboard → **Start a Quiz**, or Subjects → Biology → Class → Chapter → Topic.
2. On **Quiz Setup**, pick filters and click **Start Quiz**.
3. Answer questions, use Next/Previous, Mark for review, Clear.
4. Submit (or wait for timer) → **Result** page with score and explanations.
5. Check Dashboard: streak, points, badges update.

### 4. Daily Challenge
- Open **Today's Challenge**, complete it once.
- Streak should increase; page should say completed for today.

### 5. Other pages
- Previous NEET, NCERT Line Master, AI Generator, Badges, Streak Calendar, Leaderboard, Performance, History, Profile.

## Project structure (simple map)

```
frontend/src/
  data/          Sample subjects, questions, badges
  context/       Auth + progress (streaks, points, history)
  components/    Navbar, Footer, reusable UI
  pages/         All screens listed in the brief
  styles/        Global CSS + design tokens
  utils/         localStorage + date helpers
```

## What works now vs later

| Feature | Now | Later |
|--------|-----|-------|
| Quiz + results | Sample data | MySQL questions |
| Auth | localStorage | Spring Security + JWT |
| Streaks / points / badges | Browser storage | Backend services |
| AI generator | Filters sample bank | Real AI API via `VITE_AI_API_KEY` |
| Admin | Local add/delete | Full Spring admin APIs |

## Next step (when you are ready)

Tell me to continue with **Phase 2: Spring Boot backend + MySQL**, and we will build entities, JWT auth, and connect this frontend to the API.
