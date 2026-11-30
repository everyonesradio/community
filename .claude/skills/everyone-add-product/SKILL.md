---
name: everyone-add-product
description: >-
  Add or update a product in the Everyone products directory (src/data/products.ts): pick its
  type (product, experiment, infrastructure, community), a true status, a palette family by
  meaning, a glyph, real copy and screenshots, and check its product page and preview image.
  Use when someone says "add X to the directory", "list this repo", "update FanSync's status",
  ships a new Everyone app, or a hackathon build should join the directory.
---

# Add a product

Products are the proof that Everyone is already building. A listing should be true before it's pretty.

## 1. Gather the facts

- Repo URL (usually `github.com/everyonesradio/<name>`) and live URL if there is one.
- Who made it. Community-built products credit their makers and are type `community`; Everyone never implies ownership of someone else's work (`docs/vision.md`, "Ownership and IP").
- What it does, in one line an artist would understand.

If you can't find a real description, write `Description coming soon.` and add the product to `docs/content-todo.md`. Never invent features.

## 2. Fill the entry (`src/data/products.ts`)

| Field         | Rule                                                                                                                                                                                                                       |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `slug`        | Repo name, kebab-case. Becomes `/products/<slug>`                                                                                                                                                                          |
| `name`        | The product's own casing (FanSync, Algorhythm)                                                                                                                                                                             |
| `tagline`     | One line, ends with a period. What it is, not how great it is                                                                                                                                                              |
| `description` | One or two sentences: who it's for, what it lets them do                                                                                                                                                                   |
| `type`        | `product` (maintained) · `experiment` (prototype, may break) · `infrastructure` (APIs, libraries, SDKs) · `community` (built by or with the community)                                                                     |
| `status`      | `live` · `beta` · `building` · `archived`. Be honest; "building" is fine                                                                                                                                                   |
| `tags`        | 1–3 short tags, Title Case                                                                                                                                                                                                 |
| `family`      | Palette family by meaning: rose for fans/community, amber for listening/vinyl/editorial, indigo or teal for data/infra, blue for general tools, coral for live/commerce, graphite for neutral or archived. **Never green** |
| `glyph`       | Two characters for the icon tile (`FS`, `Ar`, `{}`)                                                                                                                                                                        |
| `screenshots` | Optional `{ src, alt }[]` in `public/products/<slug>/`. Use demo data only                                                                                                                                                 |

## 3. Check it

- `/products` card, `/products/<slug>` page, and `/products/<slug>/opengraph-image` render in both themes.
- The home widget shows the first three `product`-type entries; reorder the array if the featured set should change.
- `npm run lint && npm run typecheck && npm run build`.

## 4. Lifecycle

Note the product's stage in `docs/product-lifecycle.md` terms (idea → … → stewardship) in the PR body. A new `product`-type entry should have a README, a license and a named maintainer; if it doesn't, list what's missing in the PR.
