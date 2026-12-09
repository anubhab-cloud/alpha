---
name: frontend-design
description: Visual direction, composition, typography, and interaction design guidance for distinctive, non-generic web interfaces. Adapted from anthropics/skills (Apache-2.0).
---

# Frontend Design

Source: https://github.com/anthropics/skills/tree/main/skills/frontend-design (License: Apache-2.0)

## Core Principles
- **Subject-grounded visual direction**: Match layout, typography, color tokens, and motion directly to the project brief rather than falling back to safe, generic SaaS templates.
- **Avoid AI design clichés**:
  - Do not default to generic dark-neon or cream-terracotta palettes, identical rounded card grids, excessive glassmorphism, or decorative all-caps eyebrow badges on every block.
  - Use intentional negative space, strong typographic hierarchy, and restrained accents.
- **Design Plan before implementation**:
  - Define 4–6 semantic color tokens, distinct display and body typefaces with clear roles, a layout structure, and a memorable signature element.
- **Quality Floor**:
  - Mobile-first responsiveness (320px–430px up to 1440px) with zero horizontal overflow.
  - Visible keyboard focus rings, WCAG AA contrast in all supported themes, and full support for `prefers-reduced-motion`.
