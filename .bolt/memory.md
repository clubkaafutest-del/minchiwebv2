# Project memory

## Product intent & audience

- "Minchi" product ecosystem marketing site: homepage plus product pages (Minchi Operate, Minchi Pro), with an ecosystem list and extensions (Business, Apps, Operate, Pro, IoT, APIs).
- Audience not explicitly stated; positioned as a suite of business-facing tools.

## Brand personality & voice

- Product-focused branding across a "Minchi" family; each product has its own distinct icon.

## Visual design & UX direction

- Homepage hero: desktop dashboard with floating "Ask Minchi AI" card; **no phone/mobile overlay** — user prefers hero without mobile mockups.
- Device mockups must use realistic aspect ratios (tablet = portrait, taller than wide) and avoid overlapping/colliding with adjacent device frames in "Everywhere you work" section.
- Feature/extension cards should feel complete: each card gets a distinct icon plus ~3 short capability points with checkmarks.
- Shared graphics library across pages; keep code types consistent when extending it.

## Decisions, constraints & rationale

- Framework: Vite + React.
- Past Vite error overlays were resolved by ensuring new page files exist on disk before imports load, and fixing missing commas in JSX/array lists; changes validated via type check + production build.
- Completed: hero phone overlay removal, tablet aspect-ratio fix, full build-out of six "Your business. Your pace." cards (Business, Apps, Operate, Pro, IoT, APIs).

## Open questions & assumptions

- No `.bolt/prompt` present; no user-defined global instructions yet.
- Exact product purposes, audience, and full page inventory beyond Operate/Pro remain unconfirmed.