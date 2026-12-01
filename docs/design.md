# Design: Everyone OS

The site is an operating system for music and technology: a desktop, folders, a dock, and windows. This doc is the guide for keeping it coherent as it grows.

## Color: the icon palette

Every folder, dock tile, window badge and product icon comes from **one palette** (`src/config/palette.ts`) and **one recipe**:

> 135° linear gradient from `light` (top-left) to `deep` (bottom-right). Glyph in `ink`. Corner radius 28% on tiles. 1px inner ring at `white/20`.

| Family       | Light     | Deep      | Ink       | Meaning                                    | Used by                                       |
| ------------ | --------- | --------- | --------- | ------------------------------------------ | --------------------------------------------- |
| **Blue**     | `#5b8cff` | `#2350e6` | white     | Build: core output                         | `products/`, Co-Sign                          |
| **Indigo**   | `#8a7dff` | `#4f37db` | white     | Build: infrastructure                      | `music-apis/`, Playlist API                   |
| **Teal**     | `#2cc9d4` | `#0e8796` | white     | Build: plans & systems                     | `roadmap.md` (hidden), Playlist Archives      |
| **Violet**   | `#b57bff` | `#7a2fdb` | white     | Identity and offer                         | `mission.md`, `services.md`                   |
| **Amber**    | `#ffbe4d` | `#e8820c` | `#3d2300` | Voice                                      | `notes/`, Algorhythm                          |
| **Coral**    | `#ff8a6b` | `#e0482c` | white     | People: gatherings                         | `events/`, Bandcamp Store                     |
| **Rose**     | `#ff7aae` | `#d6336f` | white     | People: team, fans & community             | `about.md`, `community/` (next), FanSync      |
| **Graphite** | `#5a616d` | `#23272f` | white     | System                                     | Home, archived/neutral things, Silence Please |
| **Green**    | `#3fcf84` | `#0f8f5c` | white     | **Reserved** for "live" and healthy states | Status dots, `Live` badges                    |

### The rules

1. **Temperature carries meaning.** Cool hues (blue, indigo, teal) are _things we build_. Warm hues (amber, coral, rose) are _people and voice_. Violet is _identity and offer_ (who we are, what we sell). Graphite is _system_. Someone scanning the desktop should feel the split between the "workshop" and the "people" without reading a label.
2. **One family per directory, forever.** Once `events/` is coral it stays coral in the folder, the dock, the window title badge and any page accents. Consistency is what makes it feel like an OS rather than a collage.
3. **Products pick a family by what they're about**, not by personal taste: fan/community products lean rose, listening/vinyl/editorial lean amber, data/infra lean indigo or teal. Two products may share a family; the glyph tells them apart.
4. **Green is never an icon color.** It means "live". Using it decoratively dilutes the signal.
5. **Amber uses dark ink.** It's the only family light enough that white glyphs fail contrast.
6. **Orbs and wordmark move together; UI and icons don't.** The orbs travel the whole hue wheel (see Motion). The wordmark gradient (`text-gradient`, also on one phrase of every page title) and the typewriter caret (`bg-orb`) follow them through `--orb-1`/`--orb-3`, set by the background at a text-safe lightness (≥ 3.9:1 against the page in light mode, ≥ 7:1 in dark; display text needs 3:1) and defaulting to `--accent`/`--accent2` without WebGL. Links, focus rings, buttons and the icon palette stay fixed.

### Adding a new family

Only if a new directory genuinely means something none of the above do. Keep the recipe: pick a hue, `light` ≈ OKLCH L 0.74, `deep` ≈ L 0.54 with the hue shifted ~10° warmer, chroma as high as sRGB allows (~0.18). Check white text on `deep` passes 3:1; if not, give it a dark `ink`.

### Status colors (UI, not icons)

| Status   | Token                | Use                    |
| -------- | -------------------- | ---------------------- |
| Live     | `--live` (green)     | Shipped and maintained |
| Beta     | `--accent` (blue)    | Usable, changing       |
| Building | `--warn` (amber)     | In progress, not ready |
| Archived | `--muted` (graphite) | Kept for reference     |

## Surface tokens (light / dark)

Defined in `src/app/globals.css` as RGB channels so Tailwind can add alpha (`bg-fg/10`).

| Token                    | Light                | Dark                  | Use                          |
| ------------------------ | -------------------- | --------------------- | ---------------------------- |
| `--bg`                   | warm paper `#f4f3ef` | near-black `#08090e`  | Desktop                      |
| `--fg`                   | `#111116`            | `#ecebf2`             | Text, primary buttons        |
| `--muted`                | `#62626e`            | `#9696a6`             | Secondary text               |
| `--panel`                | white @ 66%          | `#12131c` @ 62%       | Glass windows, menubar, dock |
| `--accent` / `--accent2` | blue / violet        | lighter blue / violet | Links, focus, selection      |

Light and dark are designed separately, not inverted: light is warm paper with saturated orbs; dark is near-black with orbs at lower opacity so windows stay readable.

## Type

- **Inter** for reading and headings. Tight tracking on large display sizes.
- **JetBrains Mono** for the OS layer: file names, paths, eyebrows, labels, timestamps.
- Rule of thumb: if it would appear in a file manager or terminal, it's mono.

## Motion (Framer Motion)

- **The orbs change color slowly.** A base hue travels the full wheel every 2 minutes 40 seconds, starting somewhere random each visit, with two neighbors 30° and 60° along (George Francis's recipe). Colors are computed in OKLCH so every hue reads at a similar brightness, with a lift through yellow-green. `src/components/background/color.ts`; the static fallback stays fixed.
- **The orbs are alive.** On capable devices three smaller orbs follow the pointer (blue leads, indigo and violet trail), the rest lean toward it, a click makes everything bounce away with a short springy wobble, and after 3 seconds without input (or when the pointer leaves the window) they all settle back into their ambient drift. Physics lives in `src/components/background/motion.ts`; tune the constants there, keep it subtle.

- Windows open with a short spring (scale 0.97 → 1, y 24 → 0). Nothing else on the page animates in with them.
- The dock magnifies on hover (pointer devices only); icons are static on touch.
- Desktop icons are draggable; a drag never triggers navigation.
- Everything respects `prefers-reduced-motion` via `<MotionConfig reducedMotion="user">`. The orbs freeze in that mode and hide under `prefers-contrast: more`.
- Don't animate everything. Motion marks _state changes_ (open, select), not decoration.

## Principles

- **Real URLs for everything.** The OS is a skin; every directory is a real, server-rendered page that works without the desktop.
- **Show, don't promise.** The site should make it obvious Everyone is already building: products, releases, posts and events up front.
- **Mobile is a directory, not a shrunken desktop.** On small screens the desktop collapses to a grid and windows go full-width.
