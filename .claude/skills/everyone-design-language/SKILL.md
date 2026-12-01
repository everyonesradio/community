---
name: everyone-design-language
description: >-
  Everyone OS design language: the desktop/folder/window metaphor, design tokens, the icon color
  palette and what each family means, light and dark themes, motion rules, required states,
  accessibility floor, and the voice and CTA lexicon for the Everyone community site. Use whenever
  building, restyling, reviewing or writing copy for ANY Everyone UI (a page, window, card, desktop
  icon, dock item, badge, empty state, button label, preview image) and whenever picking a color,
  palette family, font, spacing, radius, shadow or animation. Also use when asked if something
  "feels on-brand", "looks generic" or "feels like a template". Load it before writing UI code.
---

# Everyone OS design language

## What this is for

Everyone is an open ecosystem for music and technology. The site is **Everyone OS**: opening it should feel like sitting down at a computer where music software is being made, not like landing on a SaaS homepage. Folders hold real work. Windows open onto real pages. The desktop shows what's live right now.

Read this, then the reference that matches the job:

| Building                                                            | Read                                                     |
| ------------------------------------------------------------------- | -------------------------------------------------------- |
| Anything visual: color, type, spacing, radius, shadow               | `references/tokens.md`                                   |
| A component or page shell, or "what do we already have?"            | `references/components.md`                               |
| A new directory, list page, detail page, preview image, empty state | `references/recipes.md` (start here for any new surface) |
| Anything that moves                                                 | `references/motion.md`                                   |
| Any words a user reads: labels, CTAs, status, empty states          | `references/voice.md`                                    |

The human-readable guide is `docs/design.md`. If it disagrees with this skill, this skill wins and the doc gets fixed in the same PR.

## The thesis

**Familiar OS grammar, warm community, real work on the desktop.**

The grammar is borrowed from desktop computing: menubar, dock, folders, `.md` documents, windows with traffic lights, a path in the title bar, mono type for anything a file manager would show. The warmth comes from the people and the music: warm paper in light mode, orbs that slowly travel the color wheel, plain human copy. The credibility comes from content: real products, real statuses, real posts. Decoration never stands in for any of it.

## Emotional targets

A surface isn't finished until it moves someone from the left column to the right.

| Surface         | Arrives feeling          | Leaves feeling                                                     |
| --------------- | ------------------------ | ------------------------------------------------------------------ |
| Desktop (home)  | "What is this?"          | "A place where music software gets built, and I can open anything" |
| Products        | "Is any of this real?"   | "These are real, I can try them, and I could help"                 |
| Product page    | "Should I use this?"     | "I know what it is, how alive it is, and how to contribute"        |
| Music API Index | "Where do I even start?" | "I found the API and I know if I can use it"                       |
| Services        | "Can they help us?"      | "I know what they'd do, how long it takes, and how to start"       |
| Mission         | "Another community?"     | "I get why it exists and where I fit"                              |
| Events          | "Is anything happening?" | "I know what's coming and how to be there"                         |
| Notes           | "Who's behind this?"     | "There's a point of view here worth following"                     |
| About           | "Who's behind this?"     | "I know the company, the people, and where it's going"             |

## Principles

Decision rules. When two conflict, the higher one wins.

### 1. Real pages under the skin

The OS is presentation. Every directory is a real, server-rendered URL with its own metadata (`pageMetadata()`) and preview image. Nothing important is reachable only by dragging, double-clicking or hovering. The site works with WebGL off, JavaScript slow, and a screen reader on.

### 2. Show, don't promise

Prefer one real thing over three placeholders. A product with a true "Building" status beats a polished card for something that doesn't exist. Empty states say what's coming _and_ give a real next action (subscribe, join, submit). Never "Lorem ipsum", never fake numbers.

### 3. Color carries meaning

Icon color comes from the palette (`src/config/palette.ts`), and each family means something:

- **Cool = things we build:** blue (products), indigo (APIs and infrastructure), teal (plans and systems)
- **Warm = people and voice:** amber (writing), coral (gatherings), rose (people: the team, fans and community)
- **Violet = identity and offer:** mission, services
- **Graphite = system:** home, archived, neutral
- **Green is never decoration.** It means _live_.

One family per directory, everywhere it appears: desktop, dock, window badge, preview image. Recipe: 135° gradient `light → deep`, glyph in `ink`, radius 28% on tiles, 1px inner ring at `white/20`. Amber is the only family with dark ink.

### 4. Tokens, not values

Colors come from the CSS-variable tokens (`bg`, `fg`, `muted`, `line`, `accent`, `accent2`, `live`, `warn`) with Tailwind alpha (`bg-fg/5`, `border-line/10`) or from `palette.ts`. No hex in components, no Tailwind palette colors (`blue-500`), no new one-off shadows. Missing a value? Add a token to `:root` _and_ `.dark` in `globals.css`, then use it.

### 5. Both themes, phone width, every time

Light is warm paper with saturated orbs; dark is near-black with orbs at lower opacity so windows stay readable. They're designed separately, not inverted. Every change is checked in both, at 1440px and at 390px. Nothing scrolls sideways.

### 6. The OS metaphor has rules

- Directories are **folders** (`name/`) when they hold many things, **documents** (`name.md`) when they're one piece of writing.
- Every inner page sits in a `<Window>` whose title bar shows the path (`~/everyone/products/fan-sync`).
- The red traffic light closes to the desktop. Yellow and green are decorative; don't give them jobs.
- **Mono** (JetBrains Mono) for the OS layer: file names, paths, eyebrows (`./products`, `## about`), labels, timestamps. **Inter** for everything people read.
- One primary button (`btn-primary`) per window: the next step in that window's story.

### 7. Motion marks a change of state

The orbs lean toward the pointer and bounce from clicks, then settle after 3s idle; windows spring open; the dock magnifies on pointer devices; icons drag without navigating. Nothing animates just to be noticed. Reduced motion is honored globally by `<MotionConfig reducedMotion="user">`. The WebGL orbs only run on capable devices (`useLowPower`); everyone else gets `StaticOrbs`. See `references/motion.md`.

### 8. Every surface has its states

Design the **empty** (Notes before the first post), **degraded** (GitHub API down: product pages show "—" and a link), **not found** (`notFound()` for unknown slugs) and **loading** states. A blank area is a bug.

### 9. Accessibility floor

Visible `:focus-visible` on everything interactive. Full keyboard operation (desktop icons are buttons, dock items are links). Skip link stays first in the tab order. Click targets at least 24×24px (use `before:-inset-*` to grow small visual targets, like the close button). Color is never the only signal: statuses have words. AA contrast in both themes. Names on icon-only controls.

### 10. Restraint

No cards inside cards. No emoji in UI. No gradients except the palette recipe, the orbs, the wordmark and page titles (one phrase each, via `text-gradient`). No stock photos. Lucide/Feather-weight line icons (`react-icons/fi`) at 14–16px.

## Before you call it done

- [ ] Right palette family, recipe followed, green only for live
- [ ] Tokens only, no hex or Tailwind palette colors in TSX
- [ ] Light and dark, 1440 and 390, captured with `capture.mjs`
- [ ] Empty/degraded/not-found states handled
- [ ] Keyboard and focus checked; targets ≥ 24px
- [ ] Copy passes `references/voice.md`
- [ ] `pageMetadata()` + `opengraph-image.tsx` for new routes
- [ ] `docs/design.md` updated if you changed a rule, token or family

## Capture loop

```bash
npm run build && npm start                         # serve on :3000
LABEL=before node .claude/skills/everyone-design-language/capture.mjs
# …make the change, rebuild, restart…
LABEL=after-1 node .claude/skills/everyone-design-language/capture.mjs
```

Writes `design-captures/<label>/<theme>/<desktop|phone>/<route>.png`. Limit with `ROUTES=/,/products`, `THEMES=dark`. Compare before and after; fix and capture again until nothing looks off. `design-captures/` is gitignored.
