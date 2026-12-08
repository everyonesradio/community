# Decisions

A short log so we don't relitigate. Newest first. Format: **decision** · why · status.

### 2026-12: Shared config and a develop branch

- **Lint, Prettier and CI come from `@everyonesradio/config`**, shared by every Everyone repo. `eslint.config.mjs` only adds our extra ignores; the rules, `import/order` groups (builtins with third-party, matching the banner script) and Prettier settings are the shared ones. `.github/workflows/ci.yml` calls the shared workflow. Zero warnings, banners and husky + lint-staged stay. · One config to keep current instead of one per repo.
- **`main` is production, `develop` is staging.** Branches come from `develop` and PRs go into `develop`. Deploy is a PR from `develop` into `main` titled `Deploy to prod (M/D)`, then a PR from `main` into `develop` titled `Sync w/ main (M/D)`. · Changes land on staging before they reach the live site.

### 2026-12: Services as one path

- **The services page is one numbered path: strategy, build, run.** Four steps (AI & Product Audit, Product Sprint, Integrations & Infrastructure, Fractional Product Lead), each with one promise, what's included and example work. "Take one step or the whole path." Replaces the separate practices and packages sections.
- **Ownership leads.** The headline is "Music software, built with you and owned by you.", since ownership is the mission and was buried in the handover step.
- **Example work is real.** It links to our own products and the API Index until client work can be named. No logo walls, no unverified numbers.
- **"Let's have a conversation" is the CTA** (was "Start a conversation"): more personal, and more human than "Start a project".
- **Why:** HIFI Labs' services page (Dec 2026) reads as one path with a repeated format and one way in, and it's easier to scan than our four sections were.

### 2026-12: Page titles share the gradient

- **Every page title carries the orb gradient on one phrase**, like the mission's "software problem." `WindowHeader` takes a `highlight` (the phrase); without it the whole title takes the gradient. Product pages gradient the product name. One look across pages instead of a one-off on mission.
- **Windows have no status bar.** The bottom strip ("about.md · 1 person · open to more", item counts) and its divider are gone; they added noise without telling anyone anything useful.

### 2026-12: Wordmark lightness

- **Wordmark and caret colors: a touch lighter in light mode (OKLCH 0.56, was 0.50), a touch darker in dark mode (0.72, was 0.76).** The light version read muddy. Worst-case contrast is now 3.9:1 on paper and 7.3:1 on near-black; the wordmark is display text, which needs 3:1.

### 2026-12: Faster color cycle

- **The color cycle is 1.5× faster:** a full turn of the wheel every 160s (was 240s), so the change is easier to notice during a visit.

### 2026-12: Orbs travel the color wheel

- **Orb colors cycle through every hue**, slowly (full wheel every 4 minutes), from a random start each visit. Blue-to-violet was never an Everyone rule; more color is welcome.
- **Recipe from George Francis's generative landing page:** a base hue plus neighbors at +30° and +60°, so the three colors always harmonize.
- **OKLCH instead of HSL** so yellows and greens don't glare and every hue reads at a similar brightness; lightness lifts a little through yellow-green to avoid olive. Same lightness in light and dark (the first dark-mode pass looked right; a brighter dark variant was tried and dropped).
- **The wordmark and the typewriter caret follow the orbs** through `--orb-1`/`--orb-3`, at a darker (light mode) or lighter (dark mode) version of the same hues, so they keep at least 3.9:1 contrast with the page (display text needs 3:1).
- **Other UI colors don't follow.** `--accent`, links, focus rings, buttons and the icon palette stay fixed for contrast and meaning. Reduced motion and the static fallback keep the default accents.

### 2026-12: Consulting, not Studio; partnerships instead of Ventures

- **"Studio" is now "Consulting"** everywhere (site, data, docs, the `everyone-consulting-proposal` skill). Same offer: AI & product consulting and product development. Consulting is the revenue engine.
- **No separate Ventures division.** The venture ambition is folded into how consulting works: regular fees by default, plus a **partnership option for startups we want to back long term** (reduced fee + small vesting equity). Artists and labels pay regular fees.
- **Why:** firms like Red Antler, Andersen and McKinsey (dot-com era) and Silicon Valley law firms have tied services to client upside. It works when cash still pays the bills and stakes stay small and disclosed; it hurts when equity replaces cash. See `docs/research/partnership-consulting.md`.
- **How we're paid stays internal.** Fees, the partnership option and its terms live in `docs/vision.md`, the research note and the `everyone-consulting-proposal` skill, not on the site. The site says consulting is long-term work, nothing about pricing models.
- **Phase 04 is now "Partnerships"** (was Ventures). The home page drops the "ventures (later)" chip.
- **Hero line** now says who we build for, how, and what we're expert in: "We build for artists, labels and music-tech teams: open-source music software made with the people who use it, and AI & product consulting from people who've shipped in music."

### 2026-11: Events back

- **Events is visible again** on the desktop, menubar, dock and sitemap, and indexable. Mission's Community card links to it again. The roadmap stays hidden.

### 2026-11: Bigger followers

- **Follower orbs about 30% bigger** (radius ⅙, ⅟7.5 and ⅟8.5 of the viewport height, was ⅛, ⅒, ⅟11), still a touch smaller than the main orbs.

### 2026-11: Slower followers

- **Follower orbs about 25% slower** (chase rates 3.4 / 2.3 / 1.2, was 4.5 / 3 / 1.6) so they drift after the pointer rather than snap to it.

### 2026-11: Three followers

- **Three follower orbs** instead of two: blue leads (chase rate 4.5), a new indigo one follows (3), violet trails (1.6). Speeds unchanged.
- **Idle is 3 seconds** (was 6): the orbs settle back sooner once the pointer stops.

### 2026-11: Notes, Events hidden, orbs that follow

- **Writings is now Notes** (`/notes`, `notes/`). `/writings` redirects permanently. Shorter, less formal, closer to how George writes.
- **Events is hidden, not deleted**, like the roadmap: off the desktop, menubar, dock and sitemap, `noindex`, still live by URL. Mission's Community card links to Discord instead; the Artists card asks for a brief by email.
- **Two follower orbs chase the pointer** (one trailing the other) and rejoin the rest 6s after the pointer goes idle or leaves the window. The other orbs lean harder than before (linear falloff, up to 160px) and clicks kick harder.
- **WebGL is no longer turned off for ≤4-core / ≤4GB machines.** Browsers under-report hardware for privacy, so normal laptops were getting the static fallback, which looked blurrier and didn't react. Now only ≤2 cores or ≤2GB, small touch screens, reduced motion or data saver get it, and the fallback itself was made sharper to match WebGL.

### 2026-11: About page, roadmap hidden, living orbs

- **About replaces Roadmap on the desktop.** `about.md` covers the company (four divisions, the flywheel), the team (George Arubi, CEO / Founder) and a short "where we're headed" drawn from the roadmap. Rose, because it's about people.
- **Roadmap is hidden, not deleted.** `/roadmap`, `src/data/roadmap.ts` and `docs/roadmap.md` stay; the page is off the desktop, menubar, dock and sitemap and marked `noindex`. Re-show it by removing `hidden: true` in `src/config/site.ts`.
- **`/about` no longer redirects to `/mission`.**
- **The orbs react to the pointer.** Subtle pull toward the cursor, a springy bounce on click, back to the ambient drift after 6s idle. Only where WebGL already runs (not phones, reduced motion or low-power devices).
- **American English** across copy, docs and skills.

### 2026-11: Lint, format and import conventions

Same setup as RCC (`hard-drive-frontend`), which shares this stack.

- **ESLint 9 flat config** with type-checked `typescript-eslint` rules, `jsx-a11y`, `unused-imports`, and `import/order` separating React/Next → third-party → `@/` → relative → styles. Zero warnings allowed. ESLint 9 rather than 10 because `jsx-a11y` and the import plugin inside `eslint-config-next` don't support 10 yet.
- **`// **` import section banners** via `scripts/apply-import-banners.mjs` (George's script from RCC). Node builtins sit under Third-Party, so ESLint groups `builtin` with `external` to agree with the script.
- **Prettier** with the shared RCC/Patchbay settings (now from `@everyonesradio/config`) (double quotes, single quotes in JSX, ES5 trailing commas, 80 columns). CI runs `format:check`.
- **husky + lint-staged** pre-commit: banners and Prettier on staged files.

### 2026-11: Agent skills and rules

Modeled on the Patchbay (`hub-frontend`, `hub-api`) and RCC (`hard-drive-frontend`) setups, fitted to Everyone.

- **`AGENTS.md` is the universal entry point; `CLAUDE.md` imports it** and adds Claude-specific workflow. Cursor rules in `.cursor/rules/` are the short law; skills in `.claude/skills/everyone-*` are the full detail.
- **Everyone's own skills are written fresh and committed:** product flow, design language (with a capture script), add a product, API Index, writing, Studio proposals. Two subagents: `design-reviewer`, `api-curator`.
- **Third-party skills are not vendored** because this repo is public. Matt Pocock's engineering skills install locally via `scripts/update-agent-skills.sh` (gitignored). Bartek Marzec's playbook skills, `deepen-task` and `context-curiosity-decisions` stay in George's private plugin and are referenced, not copied.
- **George's house style carries over:** lowercase one-line commit messages, Title Case PR titles, no username branch prefixes. Branches are named for the Notion ticket: `TS-115/fix-links`, cut from `develop` (see 2026-12).
- **Comments: sparing, Patchbay-style, with one open-source exception:** contributor-facing data and config files keep short headers and field docs. RCC's "no comments at all" was too strict for a repo strangers edit. Import section banners adopted (see below).
- **Issue tracker is GitHub Issues** (Patchbay uses Linear). Public by default; outside issues are a request surface.
- **American English** everywhere (copy, docs, skills). UK spellings were swept out in the living-orbs PR.

### 2026-11: External strategy review

An outside strategy write-up (pasted into the session) was reviewed. What we took, adapted and left:

**Adopted**

- **Three identities, kept separate:** George (DJ, technologist, public voice), Everyone (the institution), the products (things people use). → vision.md
- **Core belief:** artists should be able to influence, build, own and improve the technology that powers their work. → vision.md
- **Homepage line: "Music is better when everyone builds it."** Bolded at the top of the home intro. Mission keeps "Music has a software problem." as its headline: home is the promise, mission is the argument.
- **Four divisions: Community, Products, Studio, Ventures.** "Consulting" is now **Studio** on the site; "fund (soon)" is now **ventures (later)**. Don't present Everyone as a VC firm.
- **Product types: product / experiment / infrastructure / community.** Shown on every card in /products. → product-lifecycle.md
- **Product lifecycle** (idea → problem → prototype → feedback → release → open contribution → stewardship). → product-lifecycle.md
- **IP and ownership separation:** contributing never transfers ownership; separate entities for operating company, products and investment vehicle. → vision.md
- **Intelligence Layer** (product / intelligence / experience layers) and the early decision that products expose capabilities as APIs/tools, with approval, scoping, audit and rollback. → vision.md, ADR 0002
- **ADR convention** for technical decisions. → docs/adr/
- **"Everyone means everyone."** as the closing line of Mission.
- **90-day plan**, adjusted to what's already shipped. → 90-days.md

**Adapted**

- **Phase order.** The review put Studio fourth. We keep it in Phase 00: it's the revenue that funds everything, and the work already exists. Their "Products & Distribution" phase is folded into Phase 01 as the product lifecycle.
- **Inspirations.** Borrow from A Vinyl Bar in Shibuya (release products like singles), Measure of Music (keynotes + flagship hackathon) and Product Hunt (launches). The Measure of Music stats in the review are unverified here; check them before using publicly.
- **Navigation.** The review proposed `/apis`, `/writing`, `/community`, `/services`. We keep `/music-apis` and `/writings` (already live and clearer); `/community` and `/services` are on the Phase 00–01 list.

**Not adopted (for now)**

- Rewriting Mission in the review's longer draft. Ours stays shorter on purpose; we took the "Studio" framing and the closing line.
- "Everyone OS · 2027" / "All systems creative" chrome. Fun, but decoration; parked in ideas.md.
- The review's claims about pages it says it inspected (Notion, GitHub) aren't verified here either.

### 2026-11: Site rebuild

- **Brand name is "Everyone".** "Everyone's Radio" stays as the GitHub org and legacy name. · The company is bigger than radio; "Everyone" carries the community idea. · _Open question: rename the GitHub org later? Redirects make it cheap._
- **"About" becomes "Mission".** `/about` redirects to `/mission`. · The page now covers what we offer, not just why we exist. · Done.
- **"Projects" becomes "Products".** `/projects` redirects to `/products`. · Matches the marketplace/directory direction and the studio model. · Done.
- **Mission copy is short.** Problem (2 sentences), what Everyone is (1 sentence), four offerings, four principles, where it's going. The long manifesto lives in Notion as source material. · Visitors decide in seconds; the old page was a wall of text.
- **Desktop / OS metaphor stays and goes further.** Menubar + desktop icons + dock + every page is a window. · It's distinctive, it matches the "open source / file directory" idea, and it scales: new sections are just new folders.
- **Products have a "Type", not a "Kind".** Product / Experiment / Infrastructure / Community. Plainer word, matches how people talk about it.
- **No "now playing" carousel on the home page.** Replaced with a plain list of the main products. · It read as gimmicky; the desktop should show real work plainly.
- **One icon palette with meaning.** Cool hues for things we build, warm hues for people and voice, violet for identity, graphite for system, green reserved for "live". → design.md, `src/config/palette.ts`
- **Light and dark mode, defaulting to system.** Implemented with `next-themes` and CSS variables (`src/app/globals.css`). · Requested; also needed for an OS feel.
- **Keep the WebGL orbs, on Pixi.js.** Refactored into one full-screen, theme-aware background with proper cleanup. · It's part of the brand already. Respects `prefers-reduced-motion` and `prefers-contrast`.
- **Framer Motion for UI motion** (window open, dock magnification, draggable icons, "now playing" widget). · Requested; it's the standard for React.
- **Writings come from Substack RSS**, revalidated hourly, with an empty state until the publication exists. · George owns the audience on Substack; the site mirrors it. No CMS to maintain.
- **Content lives in typed data files** (`src/data/*.ts`) rather than a CMS. · It's open source: anyone can PR a new API or product. Revisit in Phase 02 when submissions open.
- **API submissions go through GitHub issues** (prefilled template, `api-index` label). · Zero infra, public by default, fits open source.
- **Dropped the waitlist CTA** in favor of "Join the community" (Discord). · A waitlist implies a single product launch; the community already exists. The Typeform link is still in `src/config/site.ts` if we need it.

### Open questions

- Domain: what's the production domain?
- Substack: confirm the publication URL once it's created (`site.links.substack` in `src/config/site.ts`).
- License across product repos: MIT everywhere? Needed before any spin-out.
- Event platform: Luma vs Partiful vs own RSVP.
- Is "Everyone" trademarkable in music/software classes? Check before spending on brand.
