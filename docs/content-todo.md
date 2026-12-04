# Content to-do (needs George)

Placeholders on the live site. Search the code for `TODO(copy)`.

## Products (`src/data/products.ts`)

Copy was written from repo names and GitHub descriptions. Please confirm or rewrite the **tagline** (one line) and **description** (one or two sentences) for each:

- [ ] **FanSync**: GitHub says "building for fan data". Description is a guess.
- [ ] **Algorhythm**: GitHub says "ai for vinyls". Description is a guess.
- [ ] **Silence Please**: no description on GitHub. Tagline and description are placeholders.
- [ ] **Co-Sign**: GitHub says "Make public archive by the end of the year". Tagline is a placeholder.
- [ ] **Playlist Archives**: no description. Placeholder.
- [ ] **Bandcamp Store**: deployed as "hifi-challenge". Is this a product or an archived challenge entry? Currently marked **Archived**.
- [ ] **Status** for each (live / beta / building / archived): all were guessed.
- [ ] Screenshots or a 10-second screen recording of each, for the product pages.

## Mission (`src/app/mission/page.tsx`)

- [ ] Read it through in your own voice. Especially the **Consulting** line: name the kinds of clients or outcomes you want to be known for.
- [ ] Decide whether to name yourself on the page (founder note + LinkedIn). Recommended: one line at the bottom.

## Notes

- [ ] Create the Substack publication. If the URL isn't `georgearubi.substack.com`, update `site.links.substack` in `src/config/site.ts`.

## Events (`src/data/events.ts`)

- [ ] Confirm the formats and cadences. Swap "Planning" for real dates as they're set.

## Links (`src/config/site.ts`)

- [ ] Is `everyonesradio@gmail.com` still the right contact? A domain email would read better for consulting.
- [ ] Discord invite still valid?

## Sources I couldn't reach

The Notion page, shibuyaaa.com, measureofmusic.com, the TechCrunch article and LinkedIn were blocked from the build environment, so the docs don't draw on them directly. Worth a pass to pull anything important from the Notion into `vision.md`.

## From the strategy review

- [ ] Verify the Measure of Music "not returning in 2027" claim and stats before using them in any pitch or post.
- [ ] Decide the org-wide license (MIT?) so product-lifecycle.md can say it definitively.

## Services (`src/data/services.ts`)

- [ ] Confirm the four steps of the path (AI & Product Audit, Product Sprint, Integrations & Infrastructure, Fractional Product Lead), their lengths and what's included.
- [ ] Swap the "Example work" links from our own products to client work once you're happy to name clients.
- [ ] Add 2–3 example engagements or past clients once you're happy to name them.
- [ ] Swap `site.links.consulting` (currently email) for a booking link if you use Cal.com or Calendly.

## Vercel settings

- [ ] Enable **Web Analytics** and **Speed Insights** for the project (the code is already in).
- [ ] Add a `GITHUB_TOKEN` env var (read-only, public repos) so product pages don't hit GitHub's 60 requests/hour limit.
- [ ] Set `NEXT_PUBLIC_SITE_URL` once the domain is live, so previews, canonical URLs and the sitemap use it.

## Product screenshots

- [ ] Drop images in `public/products/<slug>/` and list them under `screenshots` in `src/data/products.ts`; they appear on each product page.

## Spelling

- [x] Copy, docs and skills moved to American English.

## Consulting partnerships (`src/data/services.ts`)

- [ ] Confirm the partnership terms before talking to a startup: fee discount, stake range, vesting, and which entity holds the equity. Open questions are in `docs/research/partnership-consulting.md`.
- [ ] Get a lawyer to review the first partnership agreement.
