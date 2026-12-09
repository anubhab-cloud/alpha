# RoboFiesta — Product Requirements Document
Status: proposed implementation baseline | PS2 — Build Your Web | Owner: team Alpha

## Product mission
Build an original, fast, mobile-first redesign of the RoboFiesta festival experience. Convert a visitor arriving via a shared link into an informed participant in under one minute for a simple registration. The public website is https://www.robofiesta.in/; use it as a factual reference, not a visual template. The supplied Build Your Web problem statement (pages 3–5) is the requirements authority.

## Users and jobs
- Visitor: discover what, when, where, and why; browse competitions without signing in.
- Participant/team captain: compare rules, fees, team limits, prizes and timings; register with minimum friction; retrieve a demo pass.
- Organizer: securely view saved registrations and event-wise totals, optionally verify demo passes.

## Scope and priorities
### P0 — mandatory
- Home: RoboFiesta name, confirmed dates and venue, prominent Register CTA, clear registration status.
- Event directory and individual detail pages: description, rules/rulebook, team size, prize, contact; display missing info as TBA.
- Day-wise schedule with event times, timezone Asia/Kolkata, venues when verified.
- Event-specific registration with validation and confirmation. Preselect event; fields follow event's team constraints. No mandatory participant account.
- Sponsors, FAQ and contact as accessible standalone sections/pages. Footer implementation/content explicitly deferred to the owner; do not omit these mandatory sections.
- Original robotics visual identity; fast at 400px width; full keyboard access, visible focus, readable contrast.
- Public HTTPS deployment, public repository, demo video (~2 minutes), final README with usage/stack/live link and demo login if applicable.

### P1 — official bonuses
1. Countdown/status: before opening, ongoing, ended. Never negative; don't make up opening time.
2. Event search and category filters (Technical, Auxiliary, E-games, subject to source verification).
3. Light/dark theme with consistent contrast and persisted theme preference.
4. Actual database-backed registrations and protected organizer view. Prefer completing this before optional features.

### P2 — proposed differentiators, time-boxed
- Memory Orbit (owner-approved feature/design): dedicated previous-edition event gallery, curved panoramic rotating photo ribbon at entry, complete filterable archive below, accessible lightbox, mobile swipe and homepage preview. See docs/DESIGN.md for locked composition. Real photos supplied later; use labelled placeholders. Prioritize after mandatory features and official bonuses; never pass stock images off as actual memories.
- RoboPass: unique registration reference plus optional opaque verification token QR; download/share without exposing PII in QR.
- My Arena: locally saved events, day planner and overlap warning (only when both times known).
- RoboGuide: original lightweight mascot with curated navigation and FAQ; no AI API needed.
- Optional event recommendations by interests/team size; venue explorer only with verified venue data.
- Defer payments, full participant accounts, real check-in rollout, live chat and complex 3D unless specifically approved.

## Journey and acceptance
Home → event discovery → event detail → preselected registration → review → successful database response → confirmation/RoboPass → schedule/planner. Register CTA can route to event selection directly. Shared event links must open the correct event. All back/forward actions retain context where practical.
- A first-time visitor sees festival name, dates, venue/status and clear action on mobile without obstructive animation.
- Search/filter combines correctly; no results has reset option.
- Each event has a canonical URL; unknown content is labelled.
- Invalid email, required fields, invalid team count and duplicate submission receive actionable feedback. Loading prevents double-submit. Show success only after the relevant operation succeeds; label frontend-only demo explicitly if database is unavailable.
- Organizer data requires server-enforced authorization; never expose participant records publicly.
- Actual official event registration may be closed (previous review reported sold out). Treat this as an independent hackathon demo; verify status and label demo registration prominently. No real payments or false official admission promises.
- Test 320, 375, 400, 430, 768 and 1440 CSS pixels; no overflow; keyboard navigation; touch targets ~44px; reduced motion; slow network; success/error paths.
- Target LCP <=2.5s on representative mobile conditions; report measured results rather than claiming untested performance.

## Non-goals and content governance
No copy of existing logos, posters, designs or unauthorized assets. Confirm event facts from organizer sources; dates 9–10 Dec 2026 and 19 events were previously observed, not a license to invent missing data. Verify all per-event fields. Never invent sponsors, contact details, prices, venues, prizes or timings. Maintain provenance in the event data source. Use synthetic participant data in screenshots/video.
See AGENTS.md, docs/DESIGN.md, docs/ARCHITECTURE.md and docs/BUILD_PLAN.md. Final design and footer remain owner-controlled.
