# Design and user experience
Status: proposed direction, subject to owner approval. Footer is out of scope.

## Visual identity
Industrial Future + Chrome Robotics: editorial typography, precision engineering, original mechanical illustrations and restrained energy accents. Avoid cloning the existing retro gaming site, generic gradient dashboards, excessive glassmorphism and excessive card repetition. Proposed tokens: obsidian #09090B, carbon #18181B, chrome #F4F4F5, steel #A1A1AA, energy #FF5C00. For light theme use warm off-white and dark text; validate actual contrast, especially orange text and controls. Use a strong display face plus legible body font; use system fallbacks and minimize font payload. No unlicensed assets.

## Information hierarchy
Home: compact header → immediate hero with fest name/date/venue/status and Explore/Register actions → verified festival highlights → event categories → featured events → day-wise schedule preview → about → sponsors → FAQ/contact → final CTA. Footer remains deferred; do not create its content. Avoid blocking the primary CTA behind an intro.
Events: search + category/status chips → meaningful cards with name, category, time/team size where known → event detail route. Empty state and reset.
Details: event title, availability, summary, rules, team size, prize, timing, coordinator, registration; save/share as optional actions.
Registration: select event (skip if preselected), short contact/team fields, review, submit, success/reference. Keep user data in memory until submit, do not use localStorage for PII. Demo label before submission. Error states and retries.
Schedule: day tabs; chronological agenda, mobile cards; saved events and conflict warning optional.
My Pass: opaque reference/token, event and date, downloadable pass if implemented. Never imply an official admission ticket.
Organizer: separate authenticated route with event counts, registration table, filter and details; demo data clearly marked.

## Responsive behavior
- 320–430px: single-column content, readable text, no lateral overflow; primary actions full-width where appropriate. Compact header and proposed bottom navigation Home / Events / Schedule / My Pass (hide My Pass until feature exists). Avoid duplicate nav announcements and sticky controls covering content; respect safe-area insets and keyboard. Filter chips or accessible drawer; no hover dependency.
- 768px+: two-column layouts where content benefits.
- 1024px+: desktop top navigation, spacious hero, 3-column event catalog when space allows; no desktop-only critical functions.
- Test 400px first, then small phone, tablet and desktop. Touch targets ~44px, body text around 16px; focus ring, labels, accessible errors, skip link, heading hierarchy, dialog focus management, WCAG AA contrast as target.
- Motion: small transitions, optional cursor-reactive original robot on capable desktop; on touch use static or subtle animation. Respect prefers-reduced-motion, avoid expensive 3D and long startup animations. Use responsive images, dimensions to prevent layout shift, lazy load offscreen images, no autoplay media.
- Both themes share hierarchy; persist theme only. Prefer a static CSS/SVG mascot with reduced motion and curated guidance. All real information must remain accessible without animation.
