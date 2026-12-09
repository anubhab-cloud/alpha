---
name: shadcn
description: Registry inspection, accessible primitive composition, and semantic theming guidance for projects using shadcn/ui. Adapted from shadcn-ui/ui (MIT).
---

# shadcn/ui Skill

Source: https://ui.shadcn.com/docs/skills (License: MIT)

## Core Workflow
- **Project Awareness**: Inspect `components.json` (or run `npx shadcn@latest info --json` when configured) to verify framework, Tailwind version, path aliases, base primitive library (Radix / Base UI), and installed components.
- **Compose, Don't Reinvent**: Build UI from accessible primitives (e.g., Dialog/Sheet, Tabs, Accordion) rather than raw `div` overlays without focus management or Escape handling.
- **Semantic Theming**: Use semantic CSS variables (`bg-background`, `text-foreground`, `bg-primary`, `text-muted-foreground`, `border-border`) instead of hardcoded raw color scales.
- **Minimal Footprint**: Only add primitives actually needed for the current stage; prefer small native or existing project primitives when they meet accessibility requirements without extra runtime weight.
