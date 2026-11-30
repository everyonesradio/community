/**
 * Products built (or being built) under Everyone.
 * Source of truth for /products. Mirrors github.com/everyonesradio.
 *
 * Copy marked `// TODO(copy)` is a placeholder written from the repo name and
 * description; replace it with the real one-liner. See docs/content-todo.md.
 */
import type { PaletteKey } from "@/config/palette";

export type ProductStatus = "live" | "beta" | "building" | "archived";

/**
 * Not every repo is an equally mature product.
 * - product: actively maintained application
 * - experiment: early concept or prototype
 * - infrastructure: APIs, libraries, SDKs, developer tools
 * - community: built with or by the Everyone community
 */
export type ProductType =
  "product" | "experiment" | "infrastructure" | "community";

export interface Product {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  status: ProductStatus;
  tags: string[];
  repo: string;
  url?: string;
  type: ProductType;
  /** Icon colour family. See docs/design.md for how to pick one. */
  family: PaletteKey;
  glyph: string;
  /** Screenshots in /public, shown on the product page. */
  screenshots?: { src: string; alt: string }[];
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
    type: "product",
    family: "rose",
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
    type: "product",
    family: "amber",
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
    type: "experiment",
    family: "graphite",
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
    type: "experiment",
    family: "blue",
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
    type: "product",
    family: "teal",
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
    type: "infrastructure",
    family: "indigo",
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
    type: "experiment",
    family: "coral",
    glyph: "Bc",
  },
];

export const statusLabel: Record<ProductStatus, string> = {
  live: "Live",
  beta: "Beta",
  building: "Building",
  archived: "Archived",
};

export const typeLabel: Record<ProductType, string> = {
  product: "Product",
  experiment: "Experiment",
  infrastructure: "Infrastructure",
  community: "Community",
};

export const getProduct = (slug: string) =>
  products.find((p) => p.slug === slug);

/** `everyonesradio/fan-sync` from the repo URL */
export const repoPath = (p: Product) =>
  p.repo.replace("https://github.com/", "");
