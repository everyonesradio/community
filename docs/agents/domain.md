# Domain docs

How agent skills should load context for this repo.

## Read before exploring

- `docs/glossary.md`: Everyone's vocabulary.
- `docs/vision.md`: what Everyone is, the three identities, the four divisions, IP rules.
- `docs/decisions.md` and `docs/adr/`: decisions already made. Flag any contradiction explicitly instead of overriding it.
- `docs/roadmap.md`: which phase we're in. Don't build Phase 02+ features without a proposal.
- `.claude/skills/everyone-design-language/` and `docs/design.md`: for anything visual or worded.
- `AGENTS.md` / `CLAUDE.md`: commands and conventions.

## Layout

Single Next.js app. Content in `src/data/`, config in `src/config/`, one route per directory under `src/app/`. No database, no auth (until Phase 02).

Use `/domain-modeling` or `/grill-with-docs` (if installed) when a term or decision needs recording; write it into `docs/glossary.md` or a new ADR.
