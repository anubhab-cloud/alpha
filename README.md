# RoboFiesta ’26 · Alpha

An interactive Next.js preview of the RoboFiesta ’26 experience for RVITM Bengaluru.

> **Demo vs Official Status:** On the official [robofiesta.in](https://robofiesta.in) site, all 19 events are listed as sold out (registration closed and accommodation full). All registration flows in this repository are **demo/simulation only**—use synthetic names and email addresses.

## Stack

- **Framework:** Next.js 15 (App Router) with React 19 and TypeScript
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`) + custom CSS tokens (`src/styles/tokens.css`)
- **3D & UI:** Three.js (`LokiChatWidget` 3D assistant), Lucide React (`lucide-react`)
- **Backend / Auth (optional demo):** Supabase (`@supabase/ssr`, `@supabase/supabase-js`)

## Implemented Routes & Features

- **Interactive Landing (`/`):** Toybox Drive 3D/canvas world (`ToyboxDriveWorld`) with keyboard/pointer driving and festival navigation.
- **19-Event Catalog (`/events`, `/events/[slug]`):** Filterable directory and individual event detail pages backed by `src/data/events.ts`.
- **Schedule (`/schedule`):** Day 1 / Day 2 IST festival agenda.
- **Memory Orbit Gallery (`/gallery`):** Filterable illustration archive with keyboard navigation.
- **My Arena (`/arena`):** Saved-events comparison and orbit view.
- **Demo Registration (`/register`):** Validated team/guest registration flow (runs as a local simulation when Supabase is not configured).
- **Info & Guide (`/info`, `/guide`):** Festival info, FAQ disclosures, and participant guide.
- **Accounts & Organizer Portal (`/account`, `/login`, `/signup`, `/forgot-password`, `/reset-password`, `/admin`, `/admin/login`):** Supabase-backed demo auth and organizer views (shows an unavailable state when Supabase env vars are unset).
- **Wind 404 (`src/app/not-found.tsx`):** Custom `WindNotFoundRoute` error page.
- **Global Shell:** Persistent `CrowdFooter` (walking crowd + floating social links) and `LokiChatWidget` (3D RoboFiesta Q&A assistant) mounted in `src/app/layout.tsx`.

## Local Setup & Commands

Requires Node.js 22+.

```sh
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (or pass `-- --hostname 127.0.0.1 --port 3100`).

### Verification Commands

```sh
npm run typecheck
npm run lint
npm run build
npm start
```

## Environment Variables (`.env.example`)

Copy `.env.example` to `.env.local` if enabling the optional Supabase demo persistence (never commit real secrets):

- `NEXT_PUBLIC_SITE_URL` — App origin URL (e.g. `http://localhost:3000`)
- `NEXT_PUBLIC_SUPABASE_URL` — Demo Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Demo Supabase anon/public key
- `SUPABASE_SERVICE_ROLE_KEY` — Server-only service role key for demo registration persistence

To initialize the demo database, apply `supabase/migrations/202612090001_demo_registrations.sql`, enable email/password auth with `/auth/confirm` in allowed redirect URLs, and add any verified organizer Auth UUID to `public.organizers`.
