# Roadmap

Think in phases, not everything at once. Each phase has a goal, a short list of deliverables, and **exit criteria**: what must be true before the next phase gets real attention. Dates are targets, not promises.

**Why this order:** consulting starts on day one because it pays for everything else and George already does the work. Community comes before the directory because a directory with no community is just a list. The agent and partnerships come last because they depend on everything before them.

The public page is `/roadmap` (data in `src/data/roadmap.ts`). It's hidden from navigation for now; About shows a short version.

---

## Phase 00: Foundation (now → Q1 2027)

**Goal:** Say clearly who we are, and make every existing product easy to find, try and fork.

**Site**

- [x] Desktop-style landing page (OS directory, WebGL orbs, Framer Motion, light & dark)
- [x] Mission page replaces About: short manifesto + the offering (community, products, consulting)
- [x] Music API Index: search, categories, "open access" filter, submit-via-issue
- [x] Products directory mirroring github.com/everyonesradio
- [x] Notes page (was Writings) wired to Substack RSS (empty state until the first post)
- [x] Events page (formats, "planning" status)
- [x] Public roadmap page
- [ ] Real copy for every product (see `content-todo.md`)
- [ ] Screenshots / short videos for each product
- [x] Preview (OG) images per page, favicon, sitemap, robots
- [x] Vercel Web Analytics + Speed Insights wired in (enable in the Vercel dashboard)
- [ ] Custom domain (then set `NEXT_PUBLIC_SITE_URL`)
- [x] Product detail pages (`/products/[slug]`) with GitHub releases and contributors
- [x] CI (lint, typecheck, build) and a weekly API Index link check

**Content**

- [ ] Create the Substack publication (`georgearubi.substack.com`) and publish post #1
- [ ] Cadence: 2 posts/month. Mix: product write-ups, industry essays, event recaps

**Consulting**

- [ ] Write the consulting offer in two lines of work:
  - **AI & product consulting**: AI opportunity assessments, product strategy and roadmaps, AI workflow design, technical advisory
  - **Product development**: MVPs, music API integrations, artist and music-company infrastructure
- [ ] `/services` page (linked from Mission and home)
- [ ] Land 2 paid engagements
- [ ] Portfolio register (spreadsheet is fine): product, contributors, license, status

**Community**

- [ ] Clean up the Discord: channels for #artists, #builders, #show-and-tell, #api-index
- [ ] Contributor guide (CONTRIBUTING.md) in the org

**Exit criteria:** site live on the real domain; first post published; consulting offer live with ≥1 paying client; every product has real copy.

---

## Phase 01: Community (2027 H1)

**Goal:** Get artists and developers in a room, physical or digital, at a regular rhythm.

**Events**

- Monthly listening session + demo night (start small: 15–30 people)
- First Everyone hackathon: artist-written briefs, a sponsor API partner from the index
- Keynote series (quarterly): operators and artists, recorded and published

**Products**

- Take **FanSync** and **Algorhythm** to v1 with named artist testers
- Extract a **shared app template** (Next.js + auth + music API adapters) every new product starts from
- "Artist feedback session" before every release

**Site**

- Three formats to start: **Everyone Sessions** (talks + demos), **Everyone Meetups** (informal), **Everyone Hackathon** (the flagship, once the smaller ones have built a crowd)
- `/events`: real calendar, RSVP (Luma or similar), past-event recaps
- `/community`: contributors, artists, how to take part
- Product lifecycle in place for every repo (see `product-lifecycle.md`)
- **Music API Index v2**: curated and opinionated, not scraped. Per API: auth, pricing, rate limits, commercial-use limits, SDKs, a short editorial take. New categories: rights & royalties, music creation / generative audio
- ⌘K command palette across products, APIs, posts and events
- Event pages get their own routes

**Exit criteria:** 4+ events run; 1 hackathon done; 2 products at v1 with ≥5 active artist users each; consulting covers operating costs.

---

## Phase 02: The Directory (2027 H2)

**Goal:** One home for music software that artists have actually tried.

- Launch days for community products (Product Hunt-style, but curated)
- "Tried & tested" artist reviews on each product
- Open submissions to the API Index and product directory (moderated)
- Artist and builder profiles (who built what, who tested what)
- Every product exposes its capabilities as an API / agent tool (ADR 0002)
- Needs: auth, a database, moderation tools

**Exit criteria:** 25+ products listed, 50% from outside the core team; reviews from 20+ artists.

---

## Phase 03: The Agent (2028)

**Goal:** "I wish my Spotify did…" becomes a pull request.

- Artists describe what they want in plain language
- The agent maps it to the right open-source product, opens an issue, drafts a PR (or a personal fork)
- Per-artist forks and personalization: MySpace-style customization of music software
- A shared **music-infra SDK** so the agent works against consistent interfaces

**Dependencies:** shared app template (Phase 01), product directory + profiles (Phase 02), enough products to be worth customizing.

---

## Phase 04: Partnerships (2028+)

**Goal:** Grow alongside the teams we work with and the builders who come up in the community.

- Equity partnerships with startups through consulting (reduced fee + small vesting stake), alongside regular fees
- Spin out products that find traction; Everyone keeps a stake
- Angel cheques once there's a track record
- A separate vehicle for partnership equity, apart from the operating company
- FanSync integrations: connect FanSync to other music apps and APIs, ours and partners', so artists see more of their fans in one place. Each product stays standalone until then.

---

## Metrics we watch

| Phase | North star                                 | Supporting                                                  |
| ----- | ------------------------------------------ | ----------------------------------------------------------- |
| 00    | Consulting revenue                         | Site visits → Discord joins; Substack subscribers           |
| 01    | Repeat event attendance                    | Artists actively testing products; hackathon builds shipped |
| 02    | Products with artist reviews               | Outside submissions; launch-day traffic                     |
| 03    | Artist requests turned into merged changes | Time from request → shipped                                 |
| 04    | Portfolio value                            | Spin-outs; follow-on funding                                |
