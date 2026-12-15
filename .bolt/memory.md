# Project memory

## Product intent & audience

- Web project branded around "Minchi" family of products: a homepage plus product pages including "Minchi Operate" and "Minchi Pro".
- Audience/context not yet explicitly stated; appears to be a marketing/product site with an ecosystem of related tools.

## Brand personality & voice

- Product-line branding ("Minchi" ecosystem); tone inferred as product-focused, not yet characterized.

## Visual design & UX direction

- Homepage features an "ecosystem" list showcasing the product family (Minchi Operate, Minchi Pro, etc.).
- A shared graphics library is used across pages; keep code types consistent when extending it.

## Decisions, constraints & rationale

- Framework: Vite + React.
- Vite error overlay issues so far were resolvable by: ensuring new page files exist on disk before imports load, and fixing syntax omissions (missing commas in JSX/array lists) in the homepage ecosystem list.
- Changes are validated with type checking and production build before considering preview fixed.

## Open questions & assumptions

- No `.bolt/prompt` present; no user-defined global instructions yet.
- Exact product purpose, audience, and full page inventory (beyond Operate/Pro) are unconfirmed.