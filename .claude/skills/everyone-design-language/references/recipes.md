# Recipes

## Add a directory (a new folder or document on the desktop)

1. **Decide folder or document.** Many things inside → folder (`community/`). One piece of writing → document (`press.md`).
2. **Pick the palette family by meaning** (SKILL.md principle 3). Reuse a family only if the meaning matches (services shares violet with mission: both are "who we are and what we offer"). A genuinely new meaning → add a family per `docs/design.md` "Adding a new family".
3. `src/config/site.ts`: add the key to `DirectoryKey` and an entry to `directories` (`href`, `file`, `label`, `kind`, `blurb`). Desktop, menubar and dock pick it up.
4. `src/components/icons.tsx`: add an icon to `directoryIcons` and the family to `directoryFamily`.
5. `src/app/<key>/page.tsx`: `export const metadata = pageMetadata({...})`, render `<Window dir="<key>" path="~/everyone/<file>">` with a `WindowHeader`.
6. `src/app/<key>/opengraph-image.tsx`: copy a sibling, change path/title/subtitle/family.
7. Content in `src/data/<key>.ts`, not in JSX.
8. Check the desktop grid still balances (4 columns) and the dock fits at 390px (8 items max at 34px).
9. Update `docs/design.md` (family table) and `docs/site.md` (map).

## A list page (products, events, APIs)

- `WindowHeader` → optional filters → grid (`grid gap-4 sm:grid-cols-2 lg:grid-cols-3`) or Finder-style rows (`ApiIndex`).
- Cards: `rounded-2xl border border-line/10 bg-fg/2 p-5`, hover lift. Whole card clickable with a stretched link (`after:absolute after:inset-0`) and secondary buttons on `relative z-10`.
- End with a dashed "add yours" card that leads to a real action (email, issue, PR).
- No status bar under the window. Counts and sources go in the page, if anywhere.

## A detail page (`/products/[slug]` is the reference)

- `generateStaticParams` + `dynamicParams = false`; `notFound()` for unknown slugs.
- Back link (`./products`) in mono at the top.
- Header: icon tile, mono eyebrow (type), title, tagline, one `btn-primary` + ghost buttons.
- Two columns on `lg`: story on the left (`## about`, `## releases`), facts on the right (a `dl` of label/value rows, contribute box).
- External data (GitHub) is optional: "—" and a link when missing.

## A document window (mission, services, roadmap)

`<Window width="prose">` (services uses wide for its grids), mono `#` eyebrow, a headline that makes a claim, short sections under mono `## headings`, one closing CTA row.

## Empty state

Dashed border box, palette icon tile, one-line headline, one or two sentences, one `btn-primary` to a real action. See `/notes`.

## Preview image

`opengraph-image.tsx` exporting `alt`, `size = ogSize`, `contentType = ogContentType`, default `renderOg({ path, title, subtitle, family, glyph? })`. Title under ~30 characters reads best; subtitle one sentence.

## A desktop widget

Only for something live and useful (current phase, featured products). `glass rounded-2xl border border-line/10 p-4 shadow-window`, mono uppercase label row with a link on the right. No carousels or fake media players.
