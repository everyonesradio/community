# Roadmap

Think in phases, not everything at once. Each phase has a goal, a short list of deliverables, and **exit criteria**: what must be true before the next phase gets real attention. Dates are targets, not promises.

The public version is `/roadmap` (data in `src/data/roadmap.ts`).

---

## Phase 00: Foundation (now → Q1 2027)

**Goal:** Say clearly who we are, and make every existing product easy to find, try and fork.

**Site**

- [x] Desktop-style landing page (OS directory, WebGL orbs, Framer Motion, light & dark)
- [x] Mission page replaces About: short manifesto + the offering (community, artists, products, consulting)
- [x] Music API Index: search, categories, "open access" filter, submit-via-issue
- [x] Products directory mirroring github.com/everyonesradio
- [x] Writings page wired to Substack RSS (empty state until the first post)
- [x] Events page (formats, "planning" status)
- [x] Public roadmap page
- [ ] Real copy for every product (see `content-todo.md`)
- [ ] Screenshots / short videos for each product
- [ ] OG images per page
- [ ] Custom domain + analytics (Vercel Web Analytics is enough)

**Content**

- [ ] Create the Substack publication (`georgearubi.substack.com`) and publish post #1
- [ ] Cadence: 2 posts/month. Mix: product write-ups, industry essays, event recaps

**Business**

- [ ] Write the consulting offer: 2–3 packages (e.g. AI audit, product sprint, fractional product lead)
- [ ] Land 2 paid engagements
- [ ] Portfolio register (spreadsheet is fine): product, contributors, licence, status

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

- `/events`: real calendar, RSVP (Luma or similar), past-event recaps
- Event and product pages get their own routes (`/products/[slug]`)

**Exit criteria:** 4+ events run; 1 hackathon done; 2 products at v1 with ≥5 active artist users each; consulting covers operating costs.

---

## Phase 02: The Directory (2027 H2)

**Goal:** One home for music software that artists have actually tried.

- Launch days for community products (Product Hunt-style, but curated)
- "Tried & tested" artist reviews on each product
- Open submissions to the API Index and product directory (moderated)
- Artist and builder profiles (who built what, who tested what)
- Needs: auth, a database, moderation tools

**Exit criteria:** 25+ products listed, 50% from outside the core team; reviews from 20+ artists.

---

## Phase 03: The Agent (2028)

**Goal:** "I wish my Spotify did…" becomes a pull request.

- Artists describe what they want in plain language
- The agent maps it to the right open-source product, opens an issue, drafts a PR (or a personal fork)
- Per-artist forks and personalisation: MySpace-style customisation of music software
- A shared **music-infra SDK** so the agent works against consistent interfaces

**Dependencies:** shared app template (Phase 01), product directory + profiles (Phase 02), enough products to be worth customising.

---

## Phase 04: The Fund (2028+)

**Goal:** Back the builders who grow up in the community.

- Angel cheques into music-tech teams (start personal / syndicate)
- Spin out products with traction; Everyone keeps equity
- Portfolio support: talent from the community, distribution through the directory, artist network

---

## Metrics we watch

| Phase | North star                                 | Supporting                                                  |
| ----- | ------------------------------------------ | ----------------------------------------------------------- |
| 00    | Consulting revenue                         | Site visits → Discord joins; Substack subscribers           |
| 01    | Repeat event attendance                    | Artists actively testing products; hackathon builds shipped |
| 02    | Products with artist reviews               | Outside submissions; launch-day traffic                     |
| 03    | Artist requests turned into merged changes | Time from request → shipped                                 |
| 04    | Portfolio value                            | Spin-outs; follow-on funding                                |
