/**
 * Products built (or being built) under Everyone.
 * Source of truth for /products. Mirrors github.com/everyonesradio.
 *
 * Copy marked `// TODO(copy)` is a placeholder written from the repo name and
 * description; replace it with the real one-liner. See docs/content-todo.md.
 */
export type ProductStatus = "live" | "beta" | "building" | "archived";

export interface Product {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  status: ProductStatus;
  tags: string[];
  repo: string;
  url?: string;
  /** Two-color gradient for the app icon (CSS colors) */
  icon: [string, string];
  glyph: string;
}

const gh = (name: string) => `https://github.com/everyonesradio/${name}`;

export const products: Product[] = [
  {
    slug: "fan-sync",
    name: "FanSync",
    tagline: "Building for fan data.",
    description:
      "Tools that help artists own and understand the relationship with their fans, instead of renting it from a platform.", // TODO(copy)
    status: "beta",
    tags: ["Fan data", "Artists"],
    repo: gh("fan-sync"),
    url: "https://fan-sync.vercel.app/",
    icon: ["#2558fc", "#8c2efa"],
    glyph: "FS",
  },
  {
    slug: "algorhythm",
    name: "Algorhythm",
    tagline: "AI for vinyls.",
    description:
      "Point it at a record collection and let AI help you dig, catalogue and rediscover what's on the shelf.", // TODO(copy)
    status: "beta",
    tags: ["AI", "Vinyl", "Discovery"],
    repo: gh("algorhythm"),
    url: "https://algo-rhythm.vercel.app",
    icon: ["#f97316", "#db2777"],
    glyph: "Ar",
  },
  {
    slug: "silence-please",
    name: "Silence Please",
    tagline: "Listening, without the noise.", // TODO(copy)
    description:
      "An experiment in focused, shared listening. Description coming soon.", // TODO(copy)
    status: "beta",
    tags: ["Listening"],
    repo: gh("silence-please"),
    url: "https://silence-please.vercel.app",
    icon: ["#111827", "#4b5563"],
    glyph: "Sh",
  },
  {
    slug: "co-sign",
    name: "Co-Sign",
    tagline: "Public co-signs for music.", // TODO(copy)
    description:
      "Being prepared for a public archive. Description coming soon.", // TODO(copy)
    status: "building",
    tags: ["Community", "Discovery"],
    repo: gh("co-sign"),
    url: "https://cosign-beta.vercel.app",
    icon: ["#059669", "#0ea5e9"],
    glyph: "Co",
  },
  {
    slug: "playlist-archives",
    name: "Playlist Archives",
    tagline: "A home for playlists worth keeping.", // TODO(copy)
    description:
      "A browsable archive of community playlists, powered by the Playlist API.", // TODO(copy)
    status: "live",
    tags: ["Playlists", "Archive"],
    repo: gh("playlist-archives"),
    url: "https://playlist-archives.vercel.app",
    icon: ["#1db954", "#065f46"],
    glyph: "Pa",
  },
  {
    slug: "playlist-api",
    name: "Playlist API",
    tagline: "An r/spotifyplaylist web scraper.",
    description:
      "A Python scraper that collects playlists shared on r/spotifyplaylist so others can build on them.",
    status: "live",
    tags: ["API", "Python", "Playlists"],
    repo: gh("playlist-api"),
    icon: ["#ff4500", "#b91c1c"],
    glyph: "{}",
  },
  {
    slug: "bandcamp-store",
    name: "Bandcamp Store",
    tagline: "A hi-fi storefront for independent music.", // TODO(copy)
    description:
      "A storefront concept for selling music and merch, built for the hi-fi challenge.", // TODO(copy)
    status: "archived",
    tags: ["Commerce", "Merch"],
    repo: gh("bandcamp-store"),
    url: "https://hifi-challenge-nine.vercel.app",
    icon: ["#1da0c3", "#0f172a"],
    glyph: "Bc",
  },
];

export const statusLabel: Record<ProductStatus, string> = {
  live: "Live",
  beta: "Beta",
  building: "Building",
  archived: "Archived",
};
