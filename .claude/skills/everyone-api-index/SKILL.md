---
name: everyone-api-index
description: >-
  Curate the Everyone Music API Index (src/data/music-apis.ts): add, edit, recategorise or audit
  music APIs with verified docs URLs, one-line plain-English descriptions, the right categories
  and an honest "open access" flag. Use when someone submits an API (GitHub issue labelled
  api-index), asks to add Spotify/Tidal/etc., when the weekly link check opens a link-check issue,
  or when reviewing the index for gaps.
---

# Curate the Music API Index

The index is **curated and opinionated**, not scraped. Every entry should help a developer decide in five seconds whether to click.

## Bar for inclusion

- A public, documented API or SDK that a developer can actually apply for or use.
- Music-specific, or clearly central to music products (ticketing, audio recognition, rights).
- The docs URL resolves to developer documentation, not a marketing page or a dead portal.

Leave out: unofficial wrappers, scrapers, dead or invite-only-with-no-path programmes. Mention them in the PR if they're notable.

## Entry rules

| Field         | Rule                                                                                                                    |
| ------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `name`        | The company's own name and casing (TIDAL, DICE, setlist.fm, Musixmatch)                                                 |
| `description` | One sentence, plain, about **what you can build with it**. Under ~90 characters. No "leading", "innovative", "powerful" |
| `categories`  | 1–2 from `apiCategories`. Primary first                                                                                 |
| `url`         | Developer docs landing page. Verify it loads                                                                            |
| `open`        | `true` only if an indie developer can start for free without a sales call                                               |

Keep the array grouped roughly by category; the page sorts alphabetically anyway.

## New category?

Only when three or more entries would use it (e.g. "Rights & Royalties", "Generative Audio" from `docs/roadmap.md`). Add it to `apiCategories` and recategorise existing entries in the same PR.

## Fixing broken links

The weekly workflow opens a `link-check` issue. For each entry: find the new docs URL; if the API is gone, remove it and say so in the PR. 401/403/429 count as reachable (portals block bots); 404, 410, 5xx and DNS failures are broken. Run `npm run check:links` locally if you have network.

## Phase 01 fields (not yet in the data)

Auth type, pricing, rate limits, commercial-use limits, SDK languages, a short editorial take. When adding them, update `MusicApi`, `ApiIndex` and this skill together.
