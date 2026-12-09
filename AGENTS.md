# Agent instructions — RoboFiesta / Alpha
## Read first
Read PRD.md for scope, docs/DESIGN.md for UX, docs/ARCHITECTURE.md for structure, docs/BUILD_PLAN.md for stage order, and docs/PLUGINS.md for optional tooling. Use repo skills in .agents/skills when relevant. If a referenced document is not yet present, do not invent its contents; report the gap. README is the public project introduction.

## Workflow
- Inspect current files, git status, branch and existing decisions before editing. Respect dirty work and teammates' changes; no destructive git operations.
- Work on exactly the requested stage, state a short plan, implement the smallest complete vertical slice, run relevant checks, and summarize changes, tests and remaining risks. Do not scaffold the whole product in one task.
- Preserve the chosen stack if present. Architecture document is a proposed baseline until the team locks it; do not silently replace dependencies.
- Do not modify footer markup, design or content until the owner supplies it. Keep FAQ, sponsors and contact available elsewhere; reserve footer integration space only if needed.
- Mobile-first is non-negotiable: design for 400px first, then scale to tablet/desktop. No hover-only actions, blocked scrolling, hidden focus, or heavy motion as a dependency for navigation. Test touch, keyboard, reduced motion and both themes.
- Final visual design is approved section by section by the owner. Only Memory Orbit gallery composition is locked; read docs/DESIGN.md. Do not assume generic mockup boards, proposed global colors or other section layouts are approved. Avoid generic dashboard UI, repetitive rounded cards and gratuitous effects on public pages. Do not implement unapproved final visual designs unless explicitly instructed; functional scaffolding may proceed when requested.
- Build original layouts and art, not clones of robofiesta.in. Use verified public facts; explicitly mark unknowns. Registration is demo-only unless organizers authorize a real service.
- Use semantic HTML, typed reusable components, shared tokens and feature-local logic. Avoid repeated styles, hardcoded event data across screens, unnecessary libraries and speculative abstractions.
- Keep PII minimal, validate on server for persisted submissions, protect organizer operations, use environment variables, never commit secrets, tokens, participant data, or service role keys. No public database reads of registrations.
- Never claim tests, builds, deploys or commits succeeded unless actually verified. Do not generate fake metrics or screenshots.

## Git and hackathon constraints
The brief requires genuine meaningful progress commits every 30 minutes from 11:30 to 15:00 IST (minimum eight), public HTTPS deployment, and submission by 15:00. Documentation commits are setup only and do not substitute for timed implementation progress. Do not fabricate timing, backdate, bulk import outside-event code or push after the cutoff. Confirm organizer policy on coding agents and generated code before use.
Use clear imperative commit messages; only commit/push when requested or according to the team's explicit workflow. No force push. Never change live behavior after deadline. Update final README with stack, usage, deployment and safe demo access before submission.

## Done means
Relevant build/lint/typecheck/tests pass when available; user journey works at 400px and desktop; loading/empty/error states exist; accessibility and privacy checks pass; only requested files changed; unresolved blockers disclosed.
