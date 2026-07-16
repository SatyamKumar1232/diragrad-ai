# Diragrad — AI Career OS

A full-stack career platform: AI-style career guidance, skill-gap tracking, roadmaps, internships, courses, a resume builder, mock interviews, and an admin panel — built as a modern SaaS product.

## Tech Stack

**Frontend:** React 19, Vite, Tailwind CSS, Framer Motion, React Router, Axios, React Icons
**Backend:** Node.js, Express.js
**Database:** MongoDB + Mongoose
**Auth:** JWT, bcrypt, email verification, forgot/reset password, Google login

## Project Structure

```
diragrad/
├── backend/
│   ├── config/          # DB connection
│   ├── controllers/     # Route logic
│   ├── middlewares/     # Auth guard, error handler
│   ├── models/          # Mongoose schemas
│   ├── routes/          # Express routers
│   ├── utils/           # Email, JWT, seed script
│   ├── uploads/         # Uploaded files (resumes, avatars)
│   └── server.js
└── frontend/
    └── src/
        ├── components/  # layout, home, dashboard, ui
        ├── context/     # Auth + Theme providers
        ├── data/        # Static/demo content
        ├── hooks/       # Custom hooks (e.g. count-up)
        ├── layouts/     # Main, Auth, Dashboard layouts
        ├── pages/       # Route-level pages
        └── services/    # Axios API clients
```

## Getting Started

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env   # fill in MONGO_URI, JWT_SECRET, SMTP + Google creds
npm run seed            # populates sample roadmaps, internships, courses, testimonials + an admin user
npm run dev              # starts on http://localhost:5000
```

Seeded admin login: `admin@diragrad.com` / `Admin@123` (change this immediately in production).

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env   # set VITE_API_URL and VITE_GOOGLE_CLIENT_ID
npm run dev              # starts on http://localhost:5173
```

## Environment Variables

See `.env.example` in each folder. You will need:

- A **MongoDB Atlas** connection string (`MONGO_URI`)
- An SMTP provider for email verification & password reset (Gmail app password, SendGrid, or Mailtrap for dev)
- A **Google OAuth Client ID/Secret** from the [Google Cloud Console](https://console.cloud.google.com/) if you want Google Login working end to end

## API Overview

All routes are prefixed with `/api`.

| Resource | Routes |
|---|---|
| Auth | `/auth/register`, `/auth/login`, `/auth/google`, `/auth/verify-email/:token`, `/auth/forgot-password`, `/auth/reset-password/:token`, `/auth/me`, `/auth/logout` |
| Profile | `/profile` (GET, PUT) — private |
| Roadmaps | `/roadmaps` (GET, POST*), `/roadmaps/:slug` (GET), `/roadmaps/:id` (PUT*, DELETE*) |
| Internships | `/internships` (GET, POST*), `/internships/:id` (GET, PUT*, DELETE*) |
| Courses | `/courses` (GET, POST*), `/courses/:slug` (GET), `/courses/:id` (PUT*, DELETE*) |
| Companies | `/companies` (GET, POST*, DELETE*) |
| Blogs | `/blogs` (GET, POST*), `/blogs/:slug` (GET), `/blogs/:id` (PUT*, DELETE*) |
| Testimonials | `/testimonials` (GET, POST*, PUT*, DELETE*) |
| Notifications | `/notifications` — private |
| Bookmarks | `/bookmarks` — private |
| Applications (job tracker) | `/applications` — private |
| Admin | `/admin/users`, `/admin/analytics` — admin only |

`*` = admin-only routes (require `protect` + `adminOnly` middleware).

## Deployment Guide

### Database — MongoDB Atlas
1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas).
2. Create a database user and allow network access (0.0.0.0/0 for simplicity, or your backend host's IP).
3. Copy the connection string into `MONGO_URI`.

### Backend — Render
1. Push the `backend/` folder to a GitHub repo.
2. On [Render](https://render.com), create a new **Web Service** pointing at that repo.
3. Build command: `npm install`. Start command: `npm start`.
4. Add all variables from `.env.example` in Render's Environment tab.
5. Note the deployed URL (e.g. `https://diragrad-api.onrender.com`) — you'll need it for the frontend's `VITE_API_URL`.

### Frontend — Vercel
1. Push the `frontend/` folder to a GitHub repo (or a `frontend` subfolder of a monorepo, setting the Vercel "Root Directory").
2. Import the repo on [Vercel](https://vercel.com).
3. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
4. Add `VITE_API_URL` (your Render backend URL + `/api`) and `VITE_GOOGLE_CLIENT_ID` as environment variables.
5. Update the backend's `CLIENT_URL` env var to your live Vercel URL so CORS and email links work correctly.

## Notes on What's Scaffolded vs. Stubbed

This build ships:
- A complete, working **backend API** (auth, all data models, CRUD, admin routes).
- A **complete homepage** with every section from the brief, fully animated.
- Full **public pages**: About, Features, Roadmaps (list + detail), Internships (list, search, bookmarking), Courses (list), Blog (list + detail), Pricing, Contact — all wired to real API endpoints with loading skeletons, search, filters and pagination.
- A working **student dashboard**: Overview, Profile editor, Job Tracker (Kanban-style board), Bookmarks, Notifications, Settings (dark mode).
- A working **Admin panel**: analytics dashboard, user management (role/active toggles, delete), and content tables for Courses/Roadmaps/Internships/Blogs/Testimonials (list + delete; creation currently via API/Postman or extend `AdminResourceList` with a form).

Still stubbed as `ComingSoon` placeholders, ready to be built next since their API/data layer already exists: Resume Builder, Career Test, Mock Interview, and individual Course detail pages.

Admin access uses the same login form — log in with the seeded `admin@diragrad.com` account (or any user promoted to the `admin` role) and visit `/admin`.

## License

MIT — build on top of this freely.
