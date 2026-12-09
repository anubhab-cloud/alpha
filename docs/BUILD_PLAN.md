# Four-hour build plan
Official window 11:00–15:00 IST, 9 Dec 2026; meaningful pushes every 30 minutes 11:30 through 15:00. These are planned checkpoints, not claimed completion times. If starting late, report missed checkpoints honestly and compress scope. Verify coding-agent use with organizers. No imported outside-event code. Documentation setup commits do not guarantee compliance.

| Window IST | Deliverable | Suggested genuine milestone commit |
|---|---|---|
| 11:00–11:30 | Scaffold, tokens, responsive shell, early HTTPS preview | feat: initialize mobile-first festival shell |
| 11:30–12:00 | Hero, about, real data catalog and event browsing | feat: build festival home and event catalog |
| 12:00–12:30 | Detail routes, rules, day-wise schedule, search/filter | feat: add event details and festival agenda |
| 12:30–13:00 | Validated registration and error/success states | feat: implement event registration flow |
| 13:00–13:30 | Persist registrations and secure organizer view | feat: persist registrations and protect organizer view |
| 13:30–14:00 | Countdown/status, themes, sponsors/FAQ/contact outside footer | feat: complete festival information and accessibility |
| 14:00–14:30 | Approved Memory Orbit gallery and optional pass/planner if P0/P1 pass; mobile QA | feat: add previous-edition gallery (only if implemented) |
| 14:30–15:00 | Freeze around 14:45, verify production, final README/video | docs: finalize verified submission |

## Build gates
1. Foundation: dependency install/build; no horizontal overflow at 400px; shared navigation usable. No footer.
2. Discovery: all verified event fields centralized; detail deep link; combined search/filter; schedule correct with TBA handling.
3. Registration: invalid/valid/duplicate/network paths tested; demo clearly labelled; no fake success.
4. Data/admin: successful registration survives refresh; unauthenticated access rejected; synthetic data only.
5. Polish: 320/400/430/768/1440 width checks, keyboard/reduced motion, theme, accessible forms, mobile network and images. Record actual checks; no fabricated metrics.
6. Submission: public HTTPS URL tested outside dev session, public repo, README stack/use/demo access, ~2-minute demo video showing mobile browsing, event details, registration and organizer view if implemented. Maintain deployment unchanged after cutoff.

## Scope cuts
If time is tight, preserve mandatory requirements first; keep the gallery as a simple accessible photo archive if curved animation cannot be finished, and document the deviation. Skip mascot, 3D, venue explorer, recommendations, QR verification and planner before cutting mandatory features. Database/admin is an official bonus; if it fails, label form demo and document missing persistence rather than pretending. No payment, external AI, or footer until owner requests. Before each push check changed files and run available validation. No backdated or empty commits.
