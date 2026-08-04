# Portfolio — Backend

Node.js + Express + TypeScript + MongoDB (Mongoose) REST API powering the portfolio frontend (`../my-app`). Mirrors the content and API contracts already defined in the frontend's `src/types` and `src/lib/api/*Service.ts`.

## Getting Started

1. Make sure MongoDB is running locally (or point `MONGODB_URI` at an Atlas cluster).
2. Copy `.env.example` to `.env` and fill in the values (at minimum `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`).
3. Install dependencies and seed the database with the portfolio's real content:

```bash
npm install
npm run seed
npm run dev
```

The API listens on `http://localhost:4000` by default (`/api/*` routes).

## API Overview

| Method | Route | Notes |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/profile` | Profile/about content |
| GET | `/api/socials` | Social links + contact details |
| GET | `/api/projects` | Featured projects |
| GET | `/api/qa-projects` | QA testing case studies |
| GET | `/api/experience` | Education/experience timeline items |
| GET | `/api/skills` | Skill categories |
| GET | `/api/services` | Services offered |
| GET | `/api/achievements` | Stat counters |
| GET | `/api/timeline` | Journey timeline |
| GET | `/api/blog` | Published blog posts |
| GET | `/api/blog/:slug` | Single published post |
| GET | `/api/blog/admin/all` | **Protected** — all posts incl. drafts |
| POST/PUT/DELETE | `/api/blog`, `/api/blog/:id` | **Protected** — create/update/delete a post |
| GET | `/api/certifications`, `/api/research`, `/api/publications`, `/api/testimonials`, `/api/speaking` | Public lists for those content pages |
| POST/PUT/DELETE | same paths, `/:id` for update/delete | **Protected** — CRUD for each of the above (`makeCrudRouter`) |
| POST | `/api/contact` | Rate-limited, validated. Saves to DB + emails if SMTP is configured |
| GET | `/api/contact` | **Protected** — list stored messages |
| POST | `/api/auth/login` | Admin login, returns a JWT |
| GET | `/api/auth/me` | **Protected** — current admin user |
| GET | `/api/github/stats` | Proxies GitHub for contribution/repo stats (cached ~1hr); falls back to a placeholder calendar without `GITHUB_TOKEN` |
| GET | `/api/github/repos` | Live public repos for `GITHUB_USERNAME` (cached ~1hr), powers `/open-source` |
| POST | `/api/analytics/pageview` | Records a page view |
| GET | `/api/analytics/summary` | **Protected** — aggregate page view stats |

Protected routes require `Authorization: Bearer <token>` from `/api/auth/login`. The frontend's admin UI at `/admin` (login at `/admin/login`) manages all the CRUD-backed content above.

## Environment Variables

See `.env.example` for the full list. Notable ones:

- `SMTP_*` / `CONTACT_RECEIVER_EMAIL` — optional. Without them, contact messages still save to MongoDB; the email step just logs and no-ops. For Gmail, use an [App Password](https://myaccount.google.com/apppasswords) as `SMTP_PASS`.
- `GITHUB_TOKEN` / `GITHUB_USERNAME` — optional. Without a token, `/api/github/stats` returns public repo/follower counts where possible and a deterministic placeholder contribution calendar.

## Deploying to Railway

This folder includes a `railway.json` (Nixpacks build, `npm start`, health check at `/api/health`, auto-restart on failure), so Railway needs almost no manual configuration.

1. Push this repo to GitHub (backend can live in the same repo as the frontend, in this `backend/` folder — it's a monorepo).
2. In Railway, **New Project → Deploy from GitHub repo**, select this repo.
3. Set the service's **Root Directory** to `backend` (Settings → Root Directory). Railway will pick up `railway.json` automatically from there.
4. Add all the environment variables from `.env.example` in Railway's **Variables** tab — use a real MongoDB Atlas connection string for `MONGODB_URI` (Railway's container can't reach your local MongoDB), and set `CORS_ORIGIN` to your deployed Vercel frontend URL once you have it. Railway injects `PORT` automatically — no need to set it yourself.
5. Deploy. Once the first deploy is live, run `npm run seed` once against the same `MONGODB_URI` (either from your machine, or via `railway run npm run seed` with the Railway CLI) to populate the database.
6. Railway gives you a public URL like `https://<your-service>.up.railway.app` — set `NEXT_PUBLIC_API_URL` on the frontend (Vercel) to `https://<your-service>.up.railway.app/api`.
7. Come back and update `CORS_ORIGIN` in Railway's variables to match the real Vercel URL once you have it (comma-separate multiple origins if needed), then redeploy.

## Scripts

- `npm run dev` — start with hot reload (tsx)
- `npm run build` — compile TypeScript to `dist/`
- `npm start` — run the compiled server
- `npm run seed` — upsert the portfolio's real content + admin user into MongoDB
- `npm run typecheck` — type-check without emitting
