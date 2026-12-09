# Coding-agent skills and plugins
This document is configuration guidance, not a claim that a plugin or service is installed.

## Repository conventions
- Root AGENTS.md provides persistent instructions.
- .agents/skills/robofiesta-build/SKILL.md provides the stage workflow for repo-aware coding agents.
- plugins/robofiesta-review/plugin.json packages an optional review skill under skills/robofiesta-review/SKILL.md.
- .agents/plugins/marketplace.json makes the local package discoverable in compatible Codex clients. Install/enable only by explicit user action; the repo skill and AGENTS.md work independently of the plugin.
- No MCP endpoints, scripts, hooks, API keys or external service authentication are bundled.

## Optional tools when available
| Tool/capability | Use | Guardrail |
|---|---|---|
| Browser/Playwright | Responsive inspection, screenshots, end-to-end flows | Test 400px and real phone if possible; do not upload PII |
| GitHub connector | Read repo, review diffs, commits when authorized | No force push or unrelated changes |
| Official framework docs | Confirm API behavior and installed versions | Prefer authoritative docs; avoid random template copying |
| Supabase integration | Database schema, auth, access policy, demo records | User approves connection; never expose service keys or real PII |
| Vercel integration | Preview/deployment verification | User approves connection; freeze at deadline |
| Image/design tools | Original hero/mascot assets | Avoid copying existing branding; optimize output |
No external AI API needed for core features. Do not install tools automatically or block basic build if they are absent.

## Local plugin validation
Review manifest and skill paths, use the compatible client's local marketplace/plugin discovery, then explicitly install/test the review plugin if desired. Restart client if required. Do not assume local marketplace settings apply to cloud/workspace-managed environments. Report actual load/install result.
References: https://developers.openai.com/plugins/build/plugins and https://developers.openai.com/plugins/concepts/skills
