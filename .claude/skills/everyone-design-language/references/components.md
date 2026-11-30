# Components

Use what exists before building something new. If a pattern appears twice, extract it.

## Shell (`src/components/`)

| Component     | What it does                                                                                                                                               |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Shell`       | Skip link, `StaticOrbs`, WebGL `Background` (capable devices only), desktop grid, `MenuBar`, `<main id="main">`, `Dock`. Wraps every page via `layout.tsx` |
| `MenuBar`     | Top bar: wordmark, directory links (lg+), GitHub, Discord, `ThemeToggle`, clock                                                                            |
| `Dock`        | Bottom dock with magnification on pointer devices, active dot, `./name` tooltips                                                                           |
| `Background`  | Pixi 8 orbs. Never import directly; `Shell` decides                                                                                                        |
| `StaticOrbs`  | CSS orbs for first paint and low-power devices                                                                                                             |
| `ThemeToggle` | Light/dark switch (system by default)                                                                                                                      |

## Windows and pages

| Component                       | Use                                                                                                                                             |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `Window`                        | Every inner page. Props: `dir` (palette + icon), `path` (title bar), `status` (bottom bar), `width` (`"wide"` default, `"prose"` for documents) |
| `WindowHeader`                  | Eyebrow + title + intro paragraph at the top of a window                                                                                        |
| `StatusBadge`                   | Product status pill. Don't hand-roll status colours                                                                                             |
| `DesktopIcon`                   | Draggable folder/doc icon on the desktop. Driven by `directories` in `site.ts`                                                                  |
| `FolderGlyph`, `DocGlyph`       | The SVG icons, tinted by a palette swatch                                                                                                       |
| `ProductsWidget`, `PhaseWidget` | Desktop widgets (home only)                                                                                                                     |
| `ApiIndex`                      | Searchable, filterable list for the Music API Index                                                                                             |

## Utilities (`globals.css`)

| Class                    | Use                                                                                        |
| ------------------------ | ------------------------------------------------------------------------------------------ |
| `glass` / `glass-strong` | Translucent panel (dock, widgets / windows, menubar). Add your own `border border-line/10` |
| `btn-primary`            | The one primary action per window                                                          |
| `btn-ghost`              | Secondary actions                                                                          |
| `chip`                   | Tags, categories, cadence, durations                                                       |
| `text-gradient`          | The wordmark and one highlighted phrase per page at most                                   |
| `prose-os`               | Paragraph rhythm for document windows                                                      |
| `desktop-grid`           | Dotted desktop background                                                                  |

## Helpers

| Helper                                                 | Use                                                                                          |
| ------------------------------------------------------ | -------------------------------------------------------------------------------------------- |
| `pageMetadata({ title, description, path })`           | Every page's `metadata`                                                                      |
| `renderOg({ path, title, subtitle, family, glyph? })`  | Every `opengraph-image.tsx`                                                                  |
| `gradient(family)`, `palette[family]`                  | Icon tiles                                                                                   |
| `useMounted`, `useMediaQuery`, `useNow`, `useLowPower` | `src/lib/hooks.ts`. Use these instead of `useEffect` + `setState` (React 19 lint forbids it) |
| `getRepo`, `getReleases`, `getContributors`            | GitHub data; return null/[] on failure                                                       |
| `getPosts`                                             | Substack RSS; returns [] until the publication exists                                        |

## Icons

`react-icons/fi` (Feather) for UI, `react-icons/fa` only for brand marks (GitHub, Discord). 14–16px inline, `currentColor`. No decorative icons next to page titles.
