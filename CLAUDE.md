@AGENTS.md

# CLAUDE.md — Claude Code specifics

## Start of work

1. `git status -sb` and `git fetch`. Never edit on a stale checkout, on `main` or on `develop`.
2. If you're on `main` or `develop`, branch from the latest `develop`: `git switch -c TS-<id>/<slug> origin/develop`, named for the Notion ticket, e.g. `TS-115/fix-links`. If you're already on a feature branch, stay on it.
3. For anything non-trivial, load **`everyone-product-flow`** and pick a track before writing code.

## Before you write UI

Load **`everyone-design-language`**. It is the law for tokens, the icon palette, the OS metaphor, motion and words. `docs/design.md` is the human-readable version; where they disagree, the skill wins and the doc gets fixed.

## Before you open a PR

PRs go into `develop`, never `main`. Lint and format rules come from `@everyonesradio/config`; CI runs the same checks.

```bash
npm run lint:fix && npm run format:imports && npm run format
npm run lint && npm run typecheck && npm run build
```

For UI changes, capture before/after in both themes at desktop and phone width:

```bash
npm run build && npm start   # in another terminal
LABEL=before node .claude/skills/everyone-design-language/capture.mjs
```

Share the captures with whoever asked before opening the PR. `design-captures/` is gitignored.

## Writing for George

PR bodies, release notes and summaries follow the voice in `everyone-writing`: brief, direct, specific, no hype. Lead with what changed and what needs a human.

## Docs stay current

A change that alters a decision, the roadmap, the palette or the product lifecycle updates the matching file in `docs/` in the same PR. Technical decisions with trade-offs get an ADR in `docs/adr/`.

The same goes for the Notion project page: see "Notion is the project brain" in `AGENTS.md`.
