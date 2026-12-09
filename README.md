# RoboFiesta ’26 · Alpha

An interactive, mobile-first Next.js 15 web application for **RoboFiesta ’26** at **RV Institute of Technology and Management (RVITM), Bengaluru** (`9–10 Dec 2026`, `Asia/Kolkata`).

- **Live Vercel Deployment:** https://alpha-nine-navy.vercel.app
- **GitHub Repository:** https://github.com/anubhab-cloud/alpha

> **Demo vs Official Status:** On the official [robofiesta.in](https://www.robofiesta.in/) site, all 19 events are listed as sold out (registration closed and accommodation full). All registration flows in this repository are **demo/simulation only**—use synthetic names and email addresses.

---

## Architecture

```mermaid
flowchart TD
  User["Visitor / Participant / Organizer"] --> NextApp["Next.js 15 App Router (Vercel)"]

  subgraph Routes["Route Groups & API"]
    Landing["(landing)/ — Hero, ToyboxDriveWorld, Featured Events, Technical Lineup, GeoGlobe"]
    Festival["(festival)/ — /events, /schedule, /gallery, /arena, /guide, /info, /register, /account, /admin"]
    Errors["not-found.tsx & error.tsx — WindNotFoundRoute"]
    API["/api/registrations & /auth/confirm"]
  end

  subgraph GlobalShell["Global Shell (layout.tsx)"]
    Theme["ThemeProvider + Diagonal F1 Car Wipe + F1 Cursor"]
    Loki["LokiChatWidget (Three.js loki-avatar.glb)"]
    Footer["CrowdFooter + WalkingCrowd"]
  end

  subgraph DataAndBackend["Data & Persistence"]
    Catalog["src/data/events.ts (19 verified events) & src/data/gallery.ts"]
    Supabase["Supabase Postgres & Auth (optional demo persistence)"]
  end

  NextApp --> Routes
  NextApp --> GlobalShell
  Landing --> Catalog
  Festival --> Catalog
  API --> Supabase
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 15 (App Router), React 19, TypeScript 5 |
| **Styling & Design System** | Tailwind CSS v4 (`@tailwindcss/postcss`), custom `--rf-*` tokens (`src/styles/tokens.css`), neo-brutalist landing styles (`landing.css`), arcade festival styles (`festival.css`) |
| **3D, Canvas & Motion** | Three.js (`ToyboxDriveWorld`, `LokiChatWidget` with `loki-avatar.glb`), HTML5 Canvas (`GeoGlobe` with `topojson-client` & `world-atlas`), Web Animations API / View Transitions (`ThemeWipeOverlay`), custom SVG animations (`WindNotFound`, `CrowdFooter`) |
| **Icons & Assets** | Lucide React (`lucide-react`), 19 custom animated event/game GIFs (`public/schedule-gifs/*.gif`) |
| **Backend & Auth (Optional)** | Supabase (`@supabase/ssr`, `@supabase/supabase-js`) with RLS & server-enforced organizer checks |
| **Deployment** | Vercel (`alpha-nine-navy.vercel.app`, auto-deploys from `main`) |

---

## Implemented Routes & Features

- **Landing Page (`/`):**
  - Interactive 3D `ToyboxDriveWorld` hero diorama with keyboard/pointer driving.
  - Neo-brutalist **Featured events** cards (`Robo Race`, `Build Your Web`, `Valorant`) and **Technical lineup** timeline bars.
  - Interactive `GeoGlobe` venue globe (`RVITM · Bengaluru`) positioned above the footer.
- **19-Event Catalog (`/events`, `/events/[slug]`):** Searchable, category-filterable directory (`Technical`, `Auxiliary`, `E-games`) and individual detail pages backed by `src/data/events.ts`.
- **Day-Wise Schedule (`/schedule`):** Day 1 (`9 Dec`), Day 2 (`10 Dec`), and `Date TBA` tabs in `Asia/Kolkata` (IST) with custom animated GIF icons (`public/schedule-gifs/<slug>.gif`) beside every event.
- **Memory Orbit Gallery (`/gallery`):** Curved panoramic photo ribbon and filterable archive with keyboard lightbox navigation.
- **My Arena (`/arena`) & Guide (`/guide`):** Locally saved events planner and participant quick-start guide.
- **Demo Registration (`/register`):** Validated team/individual registration flow with local simulation fallback when Supabase is unconfigured.
- **Accounts & Organizer Portal (`/account`, `/login`, `/signup`, `/admin`, `/admin/login`):** Supabase-backed demo auth and protected organizer registration totals.
- **Global Interactive Shell (`src/app/layout.tsx`):**
  - **F1 Car Cursor & Diagonal Theme Wipe:** Desktop SVG F1 car cursor (`globals.css`) and a 1250ms diagonal F1 car theme-switch wipe (`ThemeProvider` + `ThemeWipeOverlay`).
  - **3D Loki Assistant:** Floating Three.js `loki-avatar.glb` assistant answering questions about all 19 events, timings, venue, and demo registration.
  - **CrowdFooter:** Animated walking SVG crowd and floating social links (Mail link routes to `/contact-error`).
  - **Wind 404 & Error Boundaries:** `src/app/not-found.tsx`, `src/app/error.tsx`, and `src/app/(festival)/error.tsx` render the animated `WindNotFound` page.

---

## Local Setup & Verification

Requires **Node.js 22+**.

```sh
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Verification & Production Commands

```sh
npm run typecheck   # tsc --noEmit
npm run lint        # eslint .
npm run build       # next build
npm start           # next start
```

---

## Environment Variables (`.env.example`)

Copy `.env.example` to `.env.local` if enabling optional Supabase demo persistence (never commit real secrets):

- `NEXT_PUBLIC_SITE_URL` — App origin URL (e.g., `http://localhost:3000` or `https://alpha-nine-navy.vercel.app`)
- `NEXT_PUBLIC_SUPABASE_URL` — Demo Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Demo Supabase anon/public key
- `SUPABASE_SERVICE_ROLE_KEY` — Server-only service role key for demo registration persistence

To initialize the demo database, apply `supabase/migrations/202612090001_demo_registrations.sql`, enable email/password auth with `/auth/confirm` in allowed redirect URLs, and add any verified organizer Auth UUID to `public.organizers`.
