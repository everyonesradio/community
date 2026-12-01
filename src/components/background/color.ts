/**
 * Orb colors. A base hue that slowly travels the color wheel, with two
 * neighbors 30° and 60° along (the recipe from George Francis's generative
 * landing page). Colors are computed in OKLCH so every hue reads at a similar
 * brightness; lightness lifts a little through yellow and green, where sRGB
 * can't show a saturated color that dark. Pure math, no Pixi.
 */

/** Neighbor offsets from the base hue, one per orb color group. */
export const HUE_OFFSETS = [0, 30, 60] as const;

/** Seconds for the base hue to travel the full wheel. */
export const CYCLE_SECONDS = 160;

const LIGHTNESS = 0.58;
/** Extra lightness at the center of the yellow-green band. */
const YELLOW_LIFT = 0.2;
const YELLOW_CENTER = 105;
const YELLOW_WIDTH = 70;
const CHROMA = 0.26;

const toSrgbByte = (c: number) => {
  const v = c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055;
  return Math.round(Math.min(1, Math.max(0, v)) * 255);
};

const oklchToLinearRgb = (l: number, c: number, h: number) => {
  const rad = (h * Math.PI) / 180;
  const a = c * Math.cos(rad);
  const b = c * Math.sin(rad);
  const l_ = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m_ = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s_ = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_,
    -1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_,
    -0.0041960863 * l_ - 0.7034186147 * m_ + 1.707614701 * s_,
  ] as const;
};

const inGamut = (rgb: readonly number[]) =>
  rgb.every((v) => v >= -0.0005 && v <= 1.0005);

/** OKLCH → 0xRRGGBB, reducing chroma until the color fits in sRGB. */
export function oklchToInt(l: number, c: number, h: number) {
  let lo = 0;
  let hi = c;
  let rgb = oklchToLinearRgb(l, c, h);
  if (!inGamut(rgb)) {
    for (let i = 0; i < 16; i++) {
      const mid = (lo + hi) / 2;
      if (inGamut(oklchToLinearRgb(l, mid, h))) lo = mid;
      else hi = mid;
    }
    rgb = oklchToLinearRgb(l, lo, h);
  }
  const [r, g, b] = rgb.map(toSrgbByte);
  return (r << 16) + (g << 8) + b;
}

const hueDistance = (a: number, b: number) => {
  const d = Math.abs(a - b) % 360;
  return d > 180 ? 360 - d : d;
};

/** Lightness for a hue: flat, with a smooth lift through yellow and green. */
const lightnessFor = (h: number) => {
  const t = Math.max(0, 1 - hueDistance(h, YELLOW_CENTER) / YELLOW_WIDTH);
  return LIGHTNESS + YELLOW_LIFT * (t * t * (3 - 2 * t));
};

/** The orb color for an OKLCH hue in degrees. */
export const orbColor = (h: number) => {
  const hue = ((h % 360) + 360) % 360;
  return oklchToInt(lightnessFor(hue), CHROMA, hue);
};

/** Base hue after `seconds`, starting from `start`. */
export const hueAt = (start: number, seconds: number) =>
  (start + (seconds / CYCLE_SECONDS) * 360) % 360;

/** One color per offset group for a base hue. */
export const paletteAt = (baseHue: number) =>
  HUE_OFFSETS.map((offset) => orbColor(baseHue + offset));

/** Text-safe lightness: dark enough on warm paper, light enough on near-black. */
const TEXT_LIGHTNESS = { light: 0.56, dark: 0.72 } as const;
const TEXT_CHROMA = 0.2;

/**
 * Colors for UI that follows the orbs (the wordmark gradient, the caret),
 * at a lightness that keeps readable contrast against the page background.
 */
export const textPaletteAt = (baseHue: number, dark: boolean) =>
  HUE_OFFSETS.map((offset) => {
    const hue = (((baseHue + offset) % 360) + 360) % 360;
    return oklchToInt(
      TEXT_LIGHTNESS[dark ? "dark" : "light"],
      TEXT_CHROMA,
      hue
    );
  });

/** 0xRRGGBB → "r g b", the channel format the CSS tokens use. */
export const toChannels = (n: number) =>
  `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
