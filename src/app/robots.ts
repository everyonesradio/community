// ** React Imports
import type { MetadataRoute } from "next";

// ** APIs, Custom Components, Hooks, Utils, etc.
import { site } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
