# Tokens

All tokens live in `src/app/globals.css`. Values are RGB channels so Tailwind can add alpha: `bg-fg/5`, `border-line/10`, `text-accent`.

## Color roles

| Token                   | Light                                             | Dark                | Use                                                                                                                                                                  |
| ----------------------- | ------------------------------------------------- | ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `bg`                    | `244 243 239` warm paper                          | `8 9 14` near-black | Desktop, page background                                                                                                                                             |
| `fg`                    | `17 17 22`                                        | `236 235 242`       | Body text, primary buttons (`bg-fg text-bg`)                                                                                                                         |
| `muted`                 | `98 98 110`                                       | `150 150 166`       | Secondary text, labels, timestamps                                                                                                                                   |
| `line`                  | `17 17 22`                                        | `255 255 255`       | Borders and dividers, always with alpha (`/10`, `/15`, `/20`)                                                                                                        |
| `accent`                | `37 88 252` (hue 222, the original Everyone blue) | `110 140 255`       | Links, focus rings, selection, eyebrows                                                                                                                              |
| `accent2`               | `140 46 250` (hue 282)                            | `182 120 255`       | Default second stop of the wordmark gradient                                                                                                                         |
| `orb-1`, `orb-3`        | follows the orbs                                  | follows the orbs    | Wordmark and page-title gradient, and the typewriter caret only. Set by the background at a text-safe lightness; defaults to `accent` / `accent2`. Utility: `bg-orb` |
| `live`                  | `22 163 74`                                       | `74 222 128`        | **Only** for live / healthy status                                                                                                                                   |
| `warn`                  | `217 119 6`                                       | `251 191 36`        | Building / in progress status                                                                                                                                        |
| `panel` + `panel-alpha` | white @ 0.66                                      | `18 19 28` @ 0.62   | Glass surfaces (via `glass`, `glass-strong`)                                                                                                                         |

Surfaces inside a window use `bg-fg/2` (cards) or `bg-fg/4` (inputs, hover). Borders are `border-line/10` by default, `/15` for ghost buttons, `/20`–`/25` for dashed "add" cards.

## Status

| Status   | Badge (`StatusBadge`)                       |
| -------- | ------------------------------------------- |
| Live     | `text-live border-live/30 bg-live/10`       |
| Beta     | `text-accent border-accent/30 bg-accent/10` |
| Building | `text-warn border-warn/30 bg-warn/10`       |
| Archived | `text-muted border-line/15 bg-fg/5`         |

## Icon palette

`src/config/palette.ts`. See SKILL.md principle 3 and `docs/design.md` for meanings and hex values. Use `gradient(family)` for backgrounds and `palette[family].ink` for the glyph color. Never hand-write an icon gradient.

## Type

- **Inter** (`font-sans`) for reading. Display: `text-[clamp(4rem,13vw,10rem)] font-semibold tracking-[-0.05em]` (wordmark only). Page title: `text-3xl sm:text-4xl font-semibold tracking-tight`. Card title: `text-lg font-semibold`. Body: `text-base`/`text-lg leading-relaxed text-fg/80`. Secondary: `text-sm text-muted`.
- **JetBrains Mono** (`font-mono`) for the OS layer. Eyebrows: `font-mono text-xs uppercase tracking-[0.2em]` (accent for page eyebrows, muted for `## section` headings). Chips and labels: `text-[10px]`–`text-[11px]`.
- Multi-line reading text gets `leading-relaxed`. Line length for prose: `max-w-2xl`.

## Space and radius

- Window padding: `px-5 py-8 sm:px-10 sm:py-10`. Page gutter: `px-4 sm:px-6` (16px on phones).
- Section rhythm inside a window: `mt-10` to `mt-14` between sections, `mt-4` from a section heading to its content, `gap-4` in grids.
- Radius: `rounded-2xl` windows, cards, widgets and dock; `rounded-xl` buttons; `rounded-lg` inputs and list rows; `rounded-full` chips, badges, avatars; `rounded-[28%]` app/icon tiles.

## Elevation

- `shadow-window` for windows, the dock and desktop widgets (things that float on the desktop).
- `shadow-icon` for icon tiles and app icons.
- Cards inside windows are flat: border only.
