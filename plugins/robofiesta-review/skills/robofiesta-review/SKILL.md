---
name: robofiesta-review
description: Review a RoboFiesta feature or release for PS2 requirements, mobile usability, event data integrity, registration security, and hackathon demo readiness. Use before a milestone or final submission.
---

# Review workflow
Read the project's PRD.md, AGENTS.md and relevant design/architecture/build documents. If absent, report missing context instead of assuming compliance.
- Inspect current diff and affected routes; identify P0 mandatory gaps before bonus ideas.
- Validate 400px mobile layout and desktop; also small phone if tools permit. Check scroll, touch targets, bottom navigation safe areas, keyboard and focus, contrast, reduced motion and CTA visibility. Look for actual overflow or blocked controls.
- Exercise event filtering, deep links, schedule, and the requested registration flow using synthetic data. Confirm success is tied to actual persistence or clearly labelled demo. Review no-results, invalid input, duplicate, network failures and unauthorized admin access when relevant.
- Check fact provenance, TBA markers, original artwork, no footer changes, no PII in public repo, QR, logs or browser storage, and no secret exposure.
- Run available build/lint/typecheck/test commands. Use browser evidence if available; otherwise clearly mark visual checks as unverified.
- Return findings ordered by severity with file/route, reproduction, expected/actual behavior and minimal proposed fix. End with pass/fail/not-tested for mandatory requirements and release blockers. No invented measurements.
Review by default; do not edit, deploy, commit, or push unless asked. Do not change production after the hackathon cutoff.
