---
name: robofiesta-build
description: Implement or refine a RoboFiesta PS2 feature in the Alpha repository, including mobile-first UI, events, registration, schedule, organizer dashboard, or deployment readiness. Use for each requested build stage and feature fix.
---

# RoboFiesta build workflow

1. Read root AGENTS.md and PRD.md. Open only relevant sections of docs/DESIGN.md, docs/ARCHITECTURE.md and docs/BUILD_PLAN.md. Inspect existing source and current git status; do not overwrite teammates' work.
2. Identify the requested stage, mandatory acceptance criteria, affected routes/data/components and time budget. State a concise plan; avoid unrelated refactors or new dependencies.
3. Implement the smallest working slice, starting at 400px mobile layout. Use shared design tokens, semantic markup, real event catalog and verified facts. Ensure desktop adapts without duplicating business logic. Keep footer untouched.
4. Handle loading, empty, invalid, error and success states. If persistence is in scope, validate server-side, test denied access and protect PII. No fake success or live registration claims; demo labels visible.
5. Run existing typecheck/lint/build/tests; if browser tools available, test mobile (320/400/430px) and desktop, keyboard, reduced motion, themes, primary CTA and route transitions. Test no horizontal overflow and no overlay blocking actions. Use synthetic test details only.
6. Fix regressions before adding optional animations/features. Record exact test commands, outcomes, untested cases and any scope cuts. Never assert checks not run.
7. Report modified files, completed criteria, remaining blockers and next recommended stage. Commit/push only on instruction or explicit team workflow. Use a meaningful message for actual work; do not fabricate commits or dates.

For a new stage, use this prompt pattern: "Implement Stage [n] only according to PRD.md and AGENTS.md. Follow robofiesta-build. Preserve existing work, keep footer deferred, test mobile and desktop, and report actual results."
