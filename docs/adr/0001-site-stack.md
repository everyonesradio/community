# 0001: Site stack

- **Status:** Accepted
- **Date:** 2026-11-30

## Context

The community site needs to be fast, cheap to run, easy for outside contributors to edit, and expressive enough for the OS-style design.

## Decision

- Next.js App Router on Vercel; every directory is a real, server-rendered URL.
- Tailwind with CSS-variable design tokens for light/dark; Framer Motion for UI motion; Pixi.js for the WebGL background.
- Content lives in typed files in `src/data/` (products, APIs, events, roadmap). Contributions arrive as PRs or GitHub issues.
- Writings are pulled from the Substack RSS feed and revalidated hourly. Substack is the system of record.

## Consequences

- No CMS or database to run; anyone can contribute with a PR.
- Non-technical edits need a PR or George. Revisit when open submissions arrive (Phase 02), which will need auth and a database.
