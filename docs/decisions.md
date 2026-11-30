# Decisions

A short log so we don't relitigate. Newest first. Format: **decision** · why · status.

### 2026-11: Site rebuild

- **Brand name is "Everyone".** "Everyone's Radio" stays as the GitHub org and legacy name. · The company is bigger than radio; "Everyone" carries the community idea. · _Open question: rename the GitHub org later? Redirects make it cheap._
- **"About" becomes "Mission".** `/about` redirects to `/mission`. · The page now covers what we offer, not just why we exist. · Done.
- **"Projects" becomes "Products".** `/projects` redirects to `/products`. · Matches the marketplace/directory direction and the studio model. · Done.
- **Mission copy is short.** Problem (2 sentences), what Everyone is (1 sentence), four offerings, four principles, where it's going. The long manifesto lives in Notion as source material. · Visitors decide in seconds; the old page was a wall of text.
- **Desktop / OS metaphor stays and goes further.** Menubar + desktop icons + dock + every page is a window. · It's distinctive, it matches the "open source / file directory" idea, and it scales: new sections are just new folders.
- **Light and dark mode, defaulting to system.** Implemented with `next-themes` and CSS variables (`src/app/globals.css`). · Requested; also needed for an OS feel.
- **Keep the WebGL orbs, on Pixi.js.** Refactored into one full-screen, theme-aware background with proper cleanup. · It's part of the brand already. Respects `prefers-reduced-motion` and `prefers-contrast`.
- **Framer Motion for UI motion** (window open, dock magnification, draggable icons, "now playing" widget). · Requested; it's the standard for React.
- **Writings come from Substack RSS**, revalidated hourly, with an empty state until the publication exists. · George owns the audience on Substack; the site mirrors it. No CMS to maintain.
- **Content lives in typed data files** (`src/data/*.ts`) rather than a CMS. · It's open source: anyone can PR a new API or product. Revisit in Phase 02 when submissions open.
- **API submissions go through GitHub issues** (prefilled template, `api-index` label). · Zero infra, public by default, fits open source.
- **Dropped the waitlist CTA** in favour of "Join the community" (Discord). · A waitlist implies a single product launch; the community already exists. The Typeform link is still in `src/config/site.ts` if we need it.

### Open questions

- Domain: what's the production domain?
- Substack: confirm the publication URL once it's created (`site.links.substack` in `src/config/site.ts`).
- Licence across product repos: MIT everywhere? Needed before any spin-out.
- Event platform: Luma vs Partiful vs own RSVP.
- Is "Everyone" trademarkable in music/software classes? Check before spending on brand.
