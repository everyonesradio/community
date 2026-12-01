---
name: everyone-product-flow
description: >-
  Everyone's product development flow: how agent-built work on the Everyone community site and
  its products goes from ask to merged PR. Routes every non-trivial task (new page, product
  listing, API entry, copy, docs, consulting work) to the right Everyone skills and optional
  engineering/playbook skills, and defines what "done" means. Use at the start of any feature,
  UX or copy change, content update, or agent-built change before writing code. Skip only for
  pure continuations ("yes", "go"), meta questions about tooling, or an explicit "just do it".
---

# Everyone product flow

Everyone builds music software **with artists, in public**. This skill routes work; it doesn't replace the skills it points at.

## The standard ("done" means)

| Pillar                  | Means here                                                                                                                                       | Skills                                              |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------- |
| **Show, don't promise** | The change makes Everyone look like it's already building: real products, real posts, real events. No "coming soon" when a real thing could ship | `everyone-design-language` (principle 2)            |
| **Open by default**     | Content in `src/data/`, editable by a stranger with a PR. Decisions written down in `docs/`                                                      | `everyone-add-product`, `everyone-api-index`        |
| **OS craft**            | Fits Everyone OS: right palette family, window, mono for the OS layer, both themes, phone width                                                  | `everyone-design-language`                          |
| **Artist-first**        | Copy and flows make sense to an artist, not only a developer                                                                                     | `everyone-writing`, `playbook-build` (if installed) |
| **Proof**               | CI green, before/after captures, docs updated. Not "the agent says it works"                                                                     | `capture.mjs`, `code-review` (if installed)         |

## Start every non-trivial task

1. **Restate the ask** in one line, then the _real_ goal behind it (who is this for, what should they feel or do after?). If George's own `deepen-task` skill is available, use it.
2. **Check what's decided.** Skim `docs/decisions.md`, `docs/roadmap.md` (which phase are we in?) and any ADR in `docs/adr/` that touches the area. Don't silently reverse a decision; say so.
3. **Pick a track** below.

## Tracks

### A — Site UI (new page, section, component, restyle)

`everyone-design-language` → (if installed) `playbook-build` for the moment design: empty, loading, first-visit → build → captures before/after → `design-reviewer` subagent or `playbook-review` → PR.

New directory? Follow the "Add a directory" recipe in `everyone-design-language/references/recipes.md`: it touches `site.ts`, `icons.tsx`, the route, its preview image, and `docs/design.md`.

### B — A product in the directory

`everyone-add-product`. Products are the proof of the whole company; they deserve real copy, a status that's true, and screenshots.

### C — Music API Index

`everyone-api-index` (or the `api-curator` subagent for batches). Curated and opinionated, never scraped.

### D — Words (posts, launch notes, page copy, event recaps)

`everyone-writing`. Page copy also follows the CTA lexicon in `everyone-design-language/references/voice.md`.

### E — Consulting work

`everyone-consulting-proposal` for scopes, proposals and partnership terms. Client work happens in the client's repo, not here; only public case studies come back to this site, with permission.

### F — Docs, roadmap, decisions

Edit the file in `docs/`. A technical decision with trade-offs gets an ADR (`docs/adr/template.md`). Keep `src/data/roadmap.ts` in step with `docs/roadmap.md`.

### G — Bigger or foggy ideas (Phase 02+ features like accounts, submissions, the agent layer)

Don't build straight away. Write the problem and a proposal (a GitHub issue or an ADR marked _Proposed_), check it against the phase in `docs/roadmap.md`, and get George's yes. If Matt Pocock's skills are installed: `grill-with-docs` → `to-spec` → `to-tickets`.

## Optional skills (install, don't vendor)

- **Engineering** (Matt Pocock): `./scripts/update-agent-skills.sh`. Config they read lives in `docs/agents/`.
- **Product playbook** (Bartek Marzec's plays: `playbook-build`, `playbook-plan`, `playbook-review`), `deepen-task`, `context-curiosity-decisions`: available to George through his org plugin. Use them when present; never copy them into this public repo.

## Guardrails

- Phase discipline: build what the current phase in `docs/roadmap.md` needs. Park the rest in `docs/ideas.md`.
- No accounts, databases or user data until Phase 02 says so, and then with an ADR.
- Anything that touches someone's work (contributors, artists, products built by others) credits them and never implies Everyone owns it (`docs/vision.md`, "Ownership and IP").
- Commit and PR style: `.cursor/rules/commit-message-style.mdc`, `.cursor/rules/pr-title-style.mdc`. Don't commit or push unless asked.
