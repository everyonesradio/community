// ** APIs, Custom Components, Hooks, Utils, etc.
import { site } from "@/config/site";

export interface Post {
  title: string;
  link: string;
  date: string;
  excerpt: string;
  image?: string;
}

const FEED_URL = `${site.links.substack}/feed`;

const decode = (s: string) =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;|&apos;/g, "'")
    .trim();

const tag = (xml: string, name: string) => {
  const m = new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`).exec(xml);
  return m ? decode(m[1]) : "";
};

const stripHtml = (html: string) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

/**
 * Reads the Substack RSS feed. Returns [] when the publication doesn't exist
 * yet (Substack redirects to the profile page) or the request fails, so the
 * page can show its empty state instead of erroring.
 */
export async function getPosts(): Promise<Post[]> {
  try {
    const res = await fetch(FEED_URL, { next: { revalidate: 3600 } });
    if (!res.ok) return [];
    const xml = await res.text();
    if (!xml.includes("<rss")) return [];

    const items = xml.match(/<item>[\s\S]*?<\/item>/g) ?? [];
    return items.map((item) => {
      const enclosure = /<enclosure[^>]*url="([^"]+)"/.exec(item);
      const excerpt = stripHtml(tag(item, "description"));
      return {
        title: tag(item, "title"),
        link: tag(item, "link"),
        date: tag(item, "pubDate"),
        excerpt: excerpt.length > 220 ? `${excerpt.slice(0, 217)}…` : excerpt,
        image: enclosure?.[1],
      };
    });
  } catch {
    return [];
  }
}
