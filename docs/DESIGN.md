# Design and user experience
Status: gallery composition approved by owner; all other visual sections remain proposed and require individual approval. Footer is out of scope.

## Visual identity
Industrial Future + Chrome Robotics: editorial typography, precision engineering, original mechanical illustrations and restrained energy accents. Avoid cloning the existing retro gaming site, generic gradient dashboards, excessive glassmorphism and excessive card repetition. Proposed tokens: obsidian #09090B, carbon #18181B, chrome #F4F4F5, steel #A1A1AA, energy #FF5C00. For light theme use warm off-white and dark text; validate actual contrast, especially orange text and controls. Use a strong display face plus legible body font; use system fallbacks and minimize font payload. No unlicensed assets.

## Information hierarchy
Home: compact header → immediate hero with fest name/date/venue/status and Explore/Register actions → verified festival highlights → event categories → featured events → day-wise schedule preview → about → Memory Orbit gallery preview → sponsors → FAQ/contact → final CTA. Footer remains deferred; do not create its content. Avoid blocking the primary CTA behind an intro.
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

## Approved design — Memory Orbit (Gallery)
Owner-approved reference: the supplied screenshot of a photography website featuring a continuous horizontal panoramic photo wall whose top and bottom edges curve in perspective. Use the composition and interaction as inspiration, not its branding, text or imagery. This is the only approved visual section at present.

### Exact visual direction
- Dedicated /gallery page begins with a minimal editorial heading and short introduction, followed by a wide immersive curved photo ribbon.
- The ribbon is a continuous concave panoramic wall: central images appear nearly frontal, while side panels turn in perspective and extend toward the viewer. The top and bottom silhouettes form smooth opposing curves. Photographs sit edge-to-edge or with narrow gutters; no isolated floating cards, polaroids, highlighted center card, thick borders, glow or generic dashboard widgets.
- Prioritize photography, negative space, deliberate typography and restrained controls. The gallery follows the final approved global palette, not an assumed orange/black template. Do not copy the reference website's brand, photographs or lime CTA.
- Below the opening ribbon, show the complete previous-year archive in a responsive editorial masonry grid, with year and event-category filters, captions and an accessible full-screen lightbox. Include a small homepage gallery preview linking to /gallery after the About section.
- Actual prior-edition photographs are supplied by the owner later. Use honest labelled placeholders until available; never present stock/generated images as genuine festival memories. Obtain permission for published photos.

### Interaction and mobile
- Slow seamless horizontal rotation; circular indexing without visible jumps. Mouse drag on desktop, horizontal touch swipe on mobile; vertical page scrolling must remain natural.
- Provide visible previous/next and pause/play controls; pause on hover, keyboard focus, dragging, lightbox open, or when offscreen. Reduced-motion users get a static/manual ribbon. Do not force autoplay.
- Clicking a photograph opens a lightbox with caption, keyboard arrows, Escape, swipe, focus trap and focus restoration. Preserve image aspect ratio and meaningful alt text.
- Desktop: approximately 7–9 visible panels; mobile at 400px: approximately 2–3, partial neighboring images, same visual concept with smaller geometry and lightweight transforms. No page-level horizontal overflow. Use responsive image sizes and lazy-load archive images.
- Prefer CSS perspective/transforms and lightweight pointer events or an existing motion library; no new WebGL/Three.js dependency for this feature. Provide a simple manual scroll fallback if perspective rendering is unsupported.

### Acceptance criteria
The opening matches the approved continuous curved panoramic composition, not a coverflow or scattered cards. Both mobile and desktop users can navigate, pause and open images without a mouse. Filters combine correctly, empty state is explicit, captions reflect known facts, and all images remain accessible without motion. Gallery implementation must not block mandatory PS2 features, and footer remains untouched.

## Design approval workflow
Finalize one section at a time with the owner, beginning with navigation, then hero and subsequent sections. Show distinct, considered visual directions rather than a collage of generic AI-generated screens. Do not treat previous mockup boards as approved layouts. Avoid UI slop: repetitive rounded cards, excessive gradients/glow, generic dashboard-style public pages, decorative badges, gratuitous animations and arbitrary visual clutter. Use editorial composition, hierarchy and purposeful interactions. Record each explicit approval before implementing its final visual design; functional scaffolding can proceed independently when requested.
