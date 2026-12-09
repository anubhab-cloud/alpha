# Architecture and folder plan
Status: proposal, no application scaffold yet. Keep a single deployable app; use existing stack if team selects another compatible one. Proposed Next.js App Router + TypeScript + Tailwind/CSS tokens + Supabase Postgres/Auth + Vercel. This reduces separate service deployment overhead; no separate Express backend unless a demonstrated need. Verify dependencies against installed versions when scaffolding. Use server-rendered content and small client islands for interactions.

## Planned tree (not yet created)
```text
alpha/
├── README.md
├── PRD.md
├── AGENTS.md
├── docs/
│   ├── DESIGN.md
│   ├── ARCHITECTURE.md
│   ├── BUILD_PLAN.md
│   └── PLUGINS.md
├── .agents/skills/robofiesta-build/SKILL.md
├── plugins/robofiesta-review/
├── public/
│   ├── images/              # original/authorized optimized artwork
│   │   └── gallery/         # approved previous-edition photos
│   └── icons/
├── src/
│   ├── app/
│   │   ├── layout.tsx       # shared shell; no footer until owner supplies
│   │   ├── page.tsx         # home
│   │   ├── events/page.tsx
│   │   ├── events/[slug]/page.tsx
│   │   ├── gallery/page.tsx  # approved Memory Orbit gallery
│   │   ├── schedule/page.tsx
│   │   ├── register/page.tsx
│   │   ├── pass/page.tsx    # optional
│   │   ├── planner/page.tsx # optional
│   │   ├── admin/login/page.tsx
│   │   ├── admin/page.tsx
│   │   └── api/registrations/route.ts
│   ├── components/{layout,ui,shared}/
│   ├── features/{events,registration,schedule,passes,organizer,guide,gallery}/
│   ├── data/events.ts      # one canonical catalog, verified sources
│   ├── data/gallery.ts     # owner-supplied photo metadata
│   ├── lib/{validation,formatting,supabase}/
│   ├── styles/
│   └── types/
├── supabase/migrations/
├── tests/
├── .env.example           # names only, no credentials
└── package.json
```
Create folders only as features need them. Keep server modules separate from client imports. Unknown dates/venues/prizes use nullable values, render TBA. Use Asia/Kolkata explicitly for display; store known timestamps with offset/UTC. Do not hardcode fixture details as official facts.

## Proposed data model
events: id/slug, title, category, summary, rules or official rulebook URL, min/max team size, optional fee/prize, start/end, venue, organizer contact, availability, source URL, verified timestamp, demo flag. Static typed catalog initially; avoid two unsynchronized sources.
registrations: UUID, event reference, captain name, email, college, optional phone only if needed, team name, status, created_at, idempotency key; demo flag. team_members: registration_id, minimal member fields. Optional passes: registration_id, random token hash, checked_in_at. Admin roles via trusted server-side authorization, not client flags.
Use DB constraints/transaction for event/team validity and idempotency; enforce capacity atomically only if verified. Do not expose raw PII via public endpoints.

## Service flow
POST /api/registrations → validate payload and event/demo status on server → rate limit/duplicate protection → transactional insert → success/reference. Return useful 400/409/429/500 messages without sensitive details. Public pass lookup requires unguessable secret, only reveals minimum data. Admin read/check-in routes require authenticated role on every request; RLS defense in depth. No client-exposed service-role secret. Demo admin login supplied safely if needed, seeded synthetic data only; never grant public write to real registrations.

## Deployment
Deploy an early HTTPS preview; separate demo DB from real participant data. Configure environment variables through hosting UI. Never commit .env, tokens or production participant exports. Test public URL from a phone and private/incognito window. No behavior changes after 15:00 IST deadline.

## Gallery module (planned)
src/features/gallery/{MemoryOrbit.tsx,GalleryPreview.tsx,GalleryGrid.tsx,GalleryFilters.tsx,GalleryLightbox.tsx}. Keep motion/client code isolated from the static archive. Single typed data source: id, src, width, height, alt, caption, year (nullable), event/category (nullable), credit and approved-for-publication flag. Use only authorized actual photos; clearly marked placeholder state until provided. No database or new backend needed. Use Next.js Image if selected, CSS 3D transforms and pointer events with manual fallback. Read approved composition in DESIGN.md before implementing.
