# RoboFiesta ’26 · Alpha

A local Next.js preview of the internal RoboFiesta experience. The festival organizer lists all 19 official events as sold out. All registration in this project is a demo. Use synthetic names and email addresses.

## Run locally

Use Node.js 22 or newer.

```sh
npm ci
npm run dev -- --hostname 127.0.0.1 --port 3100
```

Open [Events](http://127.0.0.1:3100/events) or [Schedule](http://127.0.0.1:3100/schedule). Open [RoboFiesta](http://127.0.0.1:3100/) for the interactive toy-car landing. Use arrow keys, WASD, or tap the ground to drive.

### Two-minute walkthrough

1. Open [Events](http://127.0.0.1:3100/events?q=robo&category=Technical) on a phone viewport. Check the filter and open [Robo Race](http://127.0.0.1:3100/events/robo-race).
2. Compare both dates in the [IST schedule](http://127.0.0.1:3100/schedule?day=2). Toggle the color theme in the header.
3. Try [demo registration](http://127.0.0.1:3100/register?event=bug-squash). Enter a synthetic captain, guest email and team name, review the details, then submit. With no database configured, the validated simulation explains that no record was saved.
4. Open [Festival Info](http://127.0.0.1:3100/info#faq) and [Memory Orbit](http://127.0.0.1:3100/gallery). Filter the archive, then open and navigate an illustration with the arrow keys. Use [My Arena](http://127.0.0.1:3100/arena) to compare saved events.
5. [Participant accounts](http://127.0.0.1:3100/account) and [organizer sign-in](http://127.0.0.1:3100/admin/login) need Supabase. They show an unavailable state in the default preview.

The festival routes include `/events`, `/events/<slug>`, `/schedule?day=1`, `/register?event=<slug>`, `/info`, `/gallery`, `/arena`, `/guide` and `/account`.

## Enable the Supabase demo

1. Copy `.env.example` to `.env.local`. Set `NEXT_PUBLIC_SITE_URL` to the app origin and fill in the Supabase URL and anon key. Set the server-only `SUPABASE_SERVICE_ROLE_KEY` to enable demo persistence.
2. Apply [the migration](supabase/migrations/202612090001_demo_registrations.sql) to a demo project. It creates registration tables, restricted RPCs and row-level read policies. Guest records remain separate from participant accounts.
3. In Supabase Authentication, enable email/password and email confirmation, then add the app’s `/auth/confirm` redirect URLs to the allowed list. Configure SMTP for real test emails if needed. Set the link in both **Confirm signup** and **Reset password** templates to `{{ .RedirectTo }}&amp;token_hash={{ .TokenHash }}`. The app sends a redirect URL that already contains a `flow` query parameter. Restart Next.js after changing configuration.
4. Create an approved organizer account through the normal signup flow, then add its verified Auth user ID to `public.organizers` from a trusted SQL console. A SQL operator can run `insert into public.organizers (user_id) values ('<verified-auth-user-uuid>');`.
5. Keep service credentials in the server environment and keep the demo database limited to test records.

See the [Supabase SSR documentation](https://supabase.com/docs/guides/auth/server-side/nextjs) for refresh cookies and the [password authentication guide](https://supabase.com/docs/guides/auth/passwords) for email setup.

## Data and components

- The typed catalog lives in `src/data/events.ts`. The official event directory supplies availability, and the organizer's published schedule supplies time windows and categories. Linked event-specific rules supply the demo team-size limits where an organizer's two listings disagree. All times are tentative. Individual room assignments and sponsor details are TBA.
- Internal pages share the robot wordmark and purple, cream, and gold palette from the landing page. The directory uses compact rows, and the menu links back to the landing page. The gallery uses generated sample illustrations, and its archive years are sample filter values. Replace them with approved photographs and metadata when available.
- The team evaluated the [Classic Header with Sheet Menu](https://dev.21st.dev/@ln-dev7/components/header-17) (React/Tailwind/Lucide, listed MIT), [SmoothUI Tabs](https://smoothui.dev/docs/primitives/tabs) and [SmoothUI Accordion](https://smoothui.dev/docs/primitives/accordion) (Base UI or Radix, [MIT](https://github.com/educlopez/smoothui/blob/main/LICENSE)). This implementation uses a native modal dialog for navigation, URL-linked date selectors, and native FAQ disclosure controls. These work with the existing Next.js stack, retain keyboard focus and require no motion dependency or registry install. Form fields and empty states use native HTML and shared styles.
- Applied skills `robofiesta-build`, `frontend-design`, `webapp-testing`, `snitch-ux` and `imagegen`.

## Check the build

```sh
npm run lint
npm run typecheck
npm run build
```

For a production preview, run `npm start -- --hostname 127.0.0.1 --port 3100` after the build.
