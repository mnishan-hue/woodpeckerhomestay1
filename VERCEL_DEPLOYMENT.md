# Deploying The Woodpecker Homestay to Vercel

This repo is now configured to deploy as a **single Vercel project** that serves
both the React frontend and the shared `/api` backend from the same domain —
no code changes are needed beyond what's already in the repo.

## How it's wired up

- `vercel.json` (repo root) tells Vercel how to build the monorepo:
  - Installs with `pnpm install --frozen-lockfile`
  - Builds only the website: `pnpm --filter @workspace/woodpecker-retreat run build`
  - Serves the built static files from `artifacts/woodpecker-retreat/dist/public`
  - Rewrites every non-`/api` route to `index.html` so client-side routing
    (the Rooms/Admin/etc. pages) works on refresh and direct links.
- `api/[...path].ts` (repo root) is a catch-all serverless function. Vercel
  auto-routes any request to `/api/*` here. It just imports and re-exports the
  same Express app (`artifacts/api-server/src/app.ts`) used by the Replit
  workflow — Express apps work as Vercel serverless functions as-is.
- `artifacts/woodpecker-retreat/vite.config.ts` no longer requires the `PORT`
  and `BASE_PATH` env vars during `vite build` (only during `dev`/`serve`),
  since Vercel's build step doesn't set them.

Because the frontend and API are served from the same Vercel domain, all the
existing `fetch("/api/...")` calls in the app keep working unmodified.

## One-time setup

### 1. Push the repo to GitHub

Vercel deploys from a Git repository. If this repo isn't on GitHub yet, connect
your GitHub account in Replit's **Git** pane and push:

<open-in-pane tool="git"></open-in-pane>

### 2. Create the Vercel project

1. Go to [vercel.com/new](https://vercel.com/new) and import the GitHub repo.
2. When asked to configure the project:
   - **Root Directory**: leave as the repo root (do *not* point it at
     `artifacts/woodpecker-retreat` — Vercel needs the whole pnpm workspace to
     resolve the shared `@workspace/*` packages).
   - **Framework Preset**: "Other" (the `vercel.json` in the repo already
     supplies the install/build/output settings, so you can leave the
     Build & Output Settings fields as detected/blank).
3. Add one environment variable before deploying:
   - `DATABASE_URL` — copy the value from this Replit project's database
     connection string (Secrets pane in the Replit workspace or the Database
     pane) and paste it into the Vercel project's **Settings → Environment
     Variables**. This must be a Postgres instance reachable from the public
     internet (Replit's built-in Postgres is Neon-backed and reachable this
     way already).
4. Click **Deploy**.

### 3. Verify after deploy

Once the deploy finishes, check:
- `https://<your-app>.vercel.app/` — homepage loads with images/fonts.
- `https://<your-app>.vercel.app/admin` — admin login screen loads.
- `https://<your-app>.vercel.app/api/reviews` — returns `[]` or existing
  reviews as JSON (confirms the API function + database connection work).
- Submitting the booking form on the homepage should succeed (confirms
  writes to the database work end-to-end).

## Notes / known limitations carried over from the source app

- The Admin page's inquiries list intentionally calls an endpoint
  (`/api/inquiries` GET) that was never implemented on the server — this
  mirrors a gap in the original app and will 404 in the admin dashboard on
  Vercel too, exactly as it does today.
- The demo admin login (`admin` / `admin@123`) is a client-side check with no
  real server-side auth — anyone can bypass it by calling the API directly.
  Treat `/admin` as a demo, not a secured back office, on either platform.
- `cors()` is currently open to all origins. Since frontend and API now share
  one Vercel domain, this isn't required for the app to function, but you may
  want to restrict it if the API is ever consumed from elsewhere.

## Redeploying after future changes

Any push to the connected GitHub branch triggers a new Vercel deployment
automatically using the same `vercel.json` configuration — no extra steps
needed.
