// ** React Imports
import type { Metadata } from "next";

// ** APIs, Custom Components, Hooks, Utils, etc.
import { site } from "@/config/site";

/**
 * Per-page metadata. Next.js doesn't merge `openGraph` between layout and
 * page, so every page sets its own title, description, canonical URL and
 * Open Graph fields through this helper. Preview images come from each
 * route's opengraph-image.tsx automatically.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} · ${site.name}`,
      description,
      url: path,
      siteName: site.name,
      type: "website",
    },
    twitter: { card: "summary_large_image" },
  };
}
