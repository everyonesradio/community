/**
 * Single source of truth for names, links and directories.
 * Change a link here and it updates everywhere.
 */
/**
 * Canonical URL for metadata, sitemap and preview images. Set
 * NEXT_PUBLIC_SITE_URL once the production domain is live; until then the
 * Vercel production URL (or localhost) is used.
 */
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const site = {
  name: "Everyone",
  url: siteUrl,
  tagline: "an open-source community for music & technology",
  description:
    "Everyone builds music software with artists, in public. Hackathons, keynotes, open-source products, and AI & product consulting for the music industry.",
  email: "everyonesradio@gmail.com",
  links: {
    discord: "https://discord.gg/eZZVYKKnPT",
    github: "https://github.com/everyonesradio",
    repo: "https://github.com/everyonesradio/community",
    substack: "https://georgearubi.substack.com",
    substackProfile: "https://substack.com/@georgearubi",
    waitlist: "https://1c9jh8g7jq6.typeform.com/to/SawCuFuh",
    /** Studio enquiries. Swap for a Cal.com / Calendly link when there is one. */
    studio:
      "mailto:everyonesradio@gmail.com?subject=" +
      encodeURIComponent("Everyone Studio enquiry"),
  },
} as const;

export type DirectoryKey =
  | "products"
  | "music-apis"
  | "events"
  | "notes"
  | "mission"
  | "services"
  | "about"
  | "roadmap";

export interface Directory {
  key: DirectoryKey;
  href: string;
  /** Filename shown on the desktop, e.g. `products/` or `mission.md` */
  file: string;
  label: string;
  kind: "folder" | "doc";
  blurb: string;
  /** Still a live page, but left off the desktop, menubar, dock and sitemap. */
  hidden?: boolean;
}

export const directories: Directory[] = [
  {
    key: "products",
    href: "/products",
    file: "products/",
    label: "Products",
    kind: "folder",
    blurb: "Open-source music apps, tried and tested by artists.",
  },
  {
    key: "music-apis",
    href: "/music-apis",
    file: "music-apis/",
    label: "Music APIs",
    kind: "folder",
    blurb: "An index of music APIs to build with.",
  },
  {
    key: "events",
    href: "/events",
    file: "events/",
    label: "Events",
    kind: "folder",
    blurb: "Hackathons, keynotes and listening sessions.",
    hidden: true,
  },
  {
    key: "notes",
    href: "/notes",
    file: "notes/",
    label: "Notes",
    kind: "folder",
    blurb: "Notes on music, software and the business between them.",
  },
  {
    key: "mission",
    href: "/mission",
    file: "mission.md",
    label: "Mission",
    kind: "doc",
    blurb: "Why we exist and what we offer.",
  },
  {
    key: "services",
    href: "/services",
    file: "services.md",
    label: "Services",
    kind: "doc",
    blurb: "Everyone Studio: AI & product consulting and development.",
  },
  {
    key: "about",
    href: "/about",
    file: "about.md",
    label: "About",
    kind: "doc",
    blurb: "The company, the team and where we're headed.",
  },
  {
    key: "roadmap",
    href: "/roadmap",
    file: "roadmap.md",
    label: "Roadmap",
    kind: "doc",
    blurb: "What we're building, phase by phase.",
    hidden: true,
  },
];

/** Directories shown on the desktop, menubar, dock and sitemap. */
export const navDirectories = directories.filter((d) => !d.hidden);
