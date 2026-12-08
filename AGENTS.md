# AGENTS.md — everyone community site

Guidance for any coding agent (Claude Code, Cursor, Codex) working in this repo. Humans: this is a good read too.

## What this is

The public site for **Everyone**, an open ecosystem for music and technology: a community, open-source products, and AI & product consulting that funds both, built around one idea. Artists should be able to influence, build, own and improve the technology that powers their work.

The site is **Everyone OS**: a desktop with folders, a dock and windows. Every directory is a real page. Read `docs/vision.md` for the company, `docs/design.md` for the look, and `docs/decisions.md` before changing anything that was already decided.

## Stack

Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind 4 (CSS-first, `src/app/globals.css`) · Framer Motion · Pixi.js 8 · next-themes · Vercel. Node 22 (`.nvmrc`, `engines`).

## Commands

```bash
npm run dev            # localhost:3000
npm run lint           # ESLint 9 via @everyonesradio/config, zero warnings allowed
npm run lint:fix       # autofix, then run format:imports
npm run format:imports # add the // ** import section banners
npm run format         # Prettier
npm run format:check   # what CI runs
npm run typecheck      # tsc --noEmit
npm run build          # production build, must pass
npm run check:links    # check every Music API Index URL (needs outbound network)
```

A husky pre-commit hook runs lint-staged: import banners + Prettier on staged files.

Lint and Prettier config come from `@everyonesradio/config`; `eslint.config.mjs` only adds repo ignores. CI (`.github/workflows/ci.yml`) calls the shared workflow, which runs lint, format check, typecheck and build on every PR and on pushes to `main` and `develop`. All four pass before a PR is ready.

## Where things live

| Path                             | What                                                                           |
| -------------------------------- | ------------------------------------------------------------------------------ |
| `src/config/site.ts`             | Name, links, the directory list (desktop, menubar and dock all read it)        |
| `src/config/palette.ts`          | Icon color families. Meaning of each is in `docs/design.md`                    |
| `src/data/*.ts`                  | Content: products, music APIs, events, services, roadmap. **Source of truth.** |
| `src/app/<dir>/page.tsx`         | One route per directory, wrapped in `<Window>`                                 |
| `src/app/**/opengraph-image.tsx` | Preview images, all via `src/lib/og.tsx`                                       |
| `src/components/`                | OS shell (menubar, dock, window, desktop icons, background) and shared UI      |
| `src/lib/`                       | Substack RSS, GitHub API, metadata helper, hooks                               |
| `docs/`                          | Vision, roadmap, decisions, design, lifecycle, ADRs, agent docs                |

## Rules that bite

- **Content goes in `src/data/`, not in JSX.** Pages render data. Contributors edit data files.
- **Tokens only.** Colors come from CSS variables (`bg`, `fg`, `muted`, `line`, `accent`, `accent2`, `live`, `warn`) or `palette.ts`. No hex in components, no Tailwind palette colors (`blue-500`).
- **Every page sets metadata through `pageMetadata()`** (`src/lib/metadata.ts`) and has an `opengraph-image.tsx`.
- **Both themes and phone width (390px)** for every UI change.
- **External data degrades gracefully.** GitHub and Substack calls return empty results on failure; the page still renders.
- **No secrets in the repo.** `GITHUB_TOKEN`, `NEXT_PUBLIC_SITE_URL` live in Vercel.
- **Don't vendor third-party skills into this public repo.** See "Agent skills" below.

## Conventions

- **Commits:** one short lowercase sentence about why. No `feat:` prefixes. `&` for and, `w/` for with. (`.cursor/rules/commit-message-style.mdc`)
- **PR titles:** short Title Case headline. (`.cursor/rules/pr-title-style.mdc`)
- **Branches:** `TS-<id>/<slug>`: the Notion ticket ID, then 2–3 words, e.g. `TS-115/fix-links`. Branch from `develop` and open PRs into `develop`. Never commit to `main` or `develop`. (`.cursor/rules/new-work-git-branch.mdc`)
- **Deploys:** `main` is production, `develop` is staging. Deploy with a PR from `develop` into `main` titled `Deploy to prod (M/D)`, then a PR from `main` into `develop` titled `Sync w/ main (M/D)`.
- **Imports:** grouped under `// **` section banners (React → Third-Party → `@/` → `../` → `./` → styles), alphabetized. ESLint `import/order` enforces the order; `npm run format:imports` adds the banners.
- **Comments:** sparing. See `.cursor/rules/comment-style.mdc`.
- **Naming:** the company is **Everyone**. See `.cursor/rules/product-naming.mdc`.

## Agent skills

Everyone's own skills live in `.claude/skills/everyone-*` and are committed:

| Skill                          | Use when                                                                     |
| ------------------------------ | ---------------------------------------------------------------------------- |
| `everyone-product-flow`        | Starting any non-trivial task. Routes to the right skills and defines "done" |
| `everyone-design-language`     | Building, restyling or reviewing any UI, or writing UI copy                  |
| `everyone-add-product`         | Adding or updating a product in the directory                                |
| `everyone-api-index`           | Adding, editing or auditing Music API Index entries                          |
| `everyone-writing`             | Substack posts, launch notes, event recaps, announcements                    |
| `everyone-consulting-proposal` | Drafting a consulting proposal or scope, including partnership terms         |

Optional engineering skills (Matt Pocock's `grill-with-docs`, `to-spec`, `tdd`, `code-review`, …) install locally with `./scripts/update-agent-skills.sh`. They are gitignored here because this repo is public; `docs/agents/` holds the config they read (issue tracker, triage labels, domain docs).

Claude subagents in `.claude/agents/`: `design-reviewer` (UI diffs vs the design language, with captures) and `api-curator` (verifies and drafts API Index entries).

## Notion is the project brain

The plan for Community lives in Notion: [Community](https://app.notion.com/p/430a631088a48117a5abdbaaabaabe17). It holds what the project is, the roadmap, decisions, docs and what needs a person. The rules are in [How we run projects](https://app.notion.com/p/430a631088a48140aa61d205d325b057).

- When a change alters the roadmap, a decision, what the product does or its status, update the Notion page in the same session: the date in the Now box, Roadmap, Decisions and Needs a person.
- Link GitHub issues and PRs from Notion; don't copy them.
- No Notion access? Say so in the PR body and list what the page needs.
- Clients, partnerships and money stay in Notion, never in this repo.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->
