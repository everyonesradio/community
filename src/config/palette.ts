/**
 * Everyone OS icon palette.
 *
 * Every folder, dock tile, window badge and product icon is drawn from one of
 * these families. One recipe for all of them: a 135° gradient from `light`
 * (top-left) to `deep` (bottom-right), with the glyph in `ink`.
 *
 * Meaning:
 *   cool hues (blue, indigo, teal) → things we build (products, APIs, roadmap)
 *   warm hues (amber, coral, rose) → people and voice (events, writing, community)
 *   violet                         → identity (mission, the brand itself)
 *   green                          → reserved for "live" and healthy states
 *   graphite                       → system (home, settings, archived things)
 *
 * The full guide, with swatches, is docs/design.md.
 */
export const palette = {
  graphite: { light: "#5a616d", deep: "#23272f", ink: "#ffffff" },
  blue: { light: "#5b8cff", deep: "#2350e6", ink: "#ffffff" },
  indigo: { light: "#8a7dff", deep: "#4f37db", ink: "#ffffff" },
  violet: { light: "#b57bff", deep: "#7a2fdb", ink: "#ffffff" },
  teal: { light: "#2cc9d4", deep: "#0e8796", ink: "#ffffff" },
  green: { light: "#3fcf84", deep: "#0f8f5c", ink: "#ffffff" },
  amber: { light: "#ffbe4d", deep: "#e8820c", ink: "#3d2300" },
  coral: { light: "#ff8a6b", deep: "#e0482c", ink: "#ffffff" },
  rose: { light: "#ff7aae", deep: "#d6336f", ink: "#ffffff" },
} as const;

export type PaletteKey = keyof typeof palette;
export type Swatch = (typeof palette)[PaletteKey];

/** The standard icon gradient for a family */
export const gradient = (key: PaletteKey, angle = 135) =>
  `linear-gradient(${angle}deg, ${palette[key].light}, ${palette[key].deep})`;
