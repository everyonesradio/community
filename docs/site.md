# The site

Next.js 16 (App Router) · React 19 · Tailwind 4 · Framer Motion · Pixi.js 8 · next-themes. Node 22. Deploys on Vercel.

## Map

```
src/
  app/
    layout.tsx          Fonts, theme provider, the OS shell
    page.tsx            Desktop: hero, desktop icons, widgets
    products/           ./products   (data: src/data/products.ts)
    products/[slug]/    product pages (GitHub data via src/lib/github.ts)
    services/           services.md  (data: src/data/services.ts)
    music-apis/         ./music-apis (data: src/data/music-apis.ts)
    events/             ./events     hidden from nav & search, still live by URL
    notes/              ./notes      (Substack RSS via src/lib/substack.ts; /writings redirects here)
    mission/            mission.md
    about/              about.md     (data: src/data/team.ts, src/data/roadmap.ts)
    roadmap/            roadmap.md   hidden from nav & search, still live by URL
    globals.css         Tailwind 4 theme + design tokens (light + dark), glass, buttons, chips
  components/
    shell.tsx           Background + menubar + dock around every page
    background/         WebGL orbs (Pixi), theme-aware
    menu-bar.tsx        Top bar: logo, sections, socials, theme toggle, clock
    dock.tsx            Bottom dock with magnification
    window.tsx          Window chrome every inner page sits in
    desktop-icon.tsx    Draggable folder/doc icons on the home page
    widgets.tsx         product list and roadmap phase widgets
    api-index.tsx       Searchable, filterable API list
    icons.tsx           Folder/doc glyphs, icon + color per directory
  config/palette.ts     Icon color families (see docs/design.md)
  config/site.ts        Name, links, directory list (add a section here)
```

## Common edits

- **Add a section**: add an entry to `directories` in `src/config/site.ts`, an icon + palette family in `components/icons.tsx` (pick the family using `docs/design.md`), and a route in `src/app/<key>/page.tsx` wrapped in `<Window>`. It shows up on the desktop, menubar and dock automatically.
- **Add an API**: append to `musicApis` in `src/data/music-apis.ts`.
- **Add a product**: append to `products` in `src/data/products.ts`.
- **Change icon colors**: edit `src/config/palette.ts`.
- **Change UI colors**: edit the CSS variables in `src/app/globals.css` (`:root` for light, `.dark` for dark).

## SEO and previews

- Every route has an `opengraph-image.tsx` built from `src/lib/og.tsx` (fonts in `src/assets/fonts`).
- Page metadata goes through `pageMetadata()` in `src/lib/metadata.ts` so each page has its own canonical URL and preview title.
- `sitemap.ts` and `robots.ts` live in `src/app`. The base URL comes from `site.url` (`NEXT_PUBLIC_SITE_URL`).

## Performance and accessibility

- The WebGL orbs load only on capable devices; low-power devices, data saver, reduced motion and small touch screens get a static CSS version (`static-orbs.tsx`, `useLowPower`).
- Skip-to-content link, visible focus on the dock and window controls.

## CI

- `.github/workflows/ci.yml`: lint, typecheck, build on every PR.
- `.github/workflows/link-check.yml`: weekly check of every API Index URL; opens an issue labeled `link-check` when something breaks. Run locally with `npm run check:links`.

## Redirects

`/about` → `/mission`, `/projects` → `/products` (`next.config.mjs`).
