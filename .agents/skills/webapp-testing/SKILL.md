---
name: webapp-testing
description: End-to-end browser QA workflow for local web applications: server lifecycle, responsive viewport checks, keyboard/focus verification, and screenshot capture. Adapted from anthropics/skills (Apache-2.0).
---

# Webapp Testing

Source: https://github.com/anthropics/skills/tree/main/skills/webapp-testing (License: Apache-2.0)

## Core Workflow
1. **Determine Target Type**: Static HTML vs. dynamic Next.js/web app requiring a running dev or production server.
2. **Reconnaissance-then-Action**:
   - Start the local server, wait for readiness, and navigate to the target URL.
   - Inspect DOM structure, computed styles, and console/network errors before asserting interactions.
3. **Responsive & Accessibility Checks**:
   - Test viewports: `320px`, `400px`, `430px`, `768px`, and `1440px`.
   - Verify zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).
   - Verify touch target sizes (~44px minimum for primary interactive controls), visible keyboard focus, `Escape` closing and focus return on dialogs/sheets, route navigation, `prefers-reduced-motion`, and light/dark theme contrast.
4. **Evidence**: Capture real mobile and desktop screenshots and report exact commands and observed results.
