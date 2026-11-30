/**
 * Minimal GitHub REST client for product pages. Unauthenticated requests are
 * limited to 60/hour per IP; set GITHUB_TOKEN in Vercel to raise that.
 * Every function returns null/[] on failure so pages still render.
 */
const API = "https://api.github.com";
const REVALIDATE = 60 * 60 * 6; // 6 hours

async function gh<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${API}${path}`, {
      headers: {
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        ...(process.env.GITHUB_TOKEN
          ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
          : {}),
      },
      next: { revalidate: REVALIDATE },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export interface RepoInfo {
  description: string | null;
  language: string | null;
  license: string | null;
  stars: number;
  openIssues: number;
  pushedAt: string;
  topics: string[];
}

export async function getRepo(path: string): Promise<RepoInfo | null> {
  const r = await gh<{
    description: string | null;
    language: string | null;
    license: { spdx_id: string; name: string } | null;
    stargazers_count: number;
    open_issues_count: number;
    pushed_at: string;
    topics?: string[];
  }>(`/repos/${path}`);
  if (!r) return null;
  return {
    description: r.description,
    language: r.language,
    license:
      r.license && r.license.spdx_id !== "NOASSERTION"
        ? r.license.spdx_id
        : null,
    stars: r.stargazers_count,
    openIssues: r.open_issues_count,
    pushedAt: r.pushed_at,
    topics: r.topics ?? [],
  };
}

export interface Release {
  name: string;
  tag: string;
  url: string;
  publishedAt: string;
  body: string;
}

export async function getReleases(path: string, limit = 5): Promise<Release[]> {
  const r = await gh<
    {
      name: string | null;
      tag_name: string;
      html_url: string;
      published_at: string;
      body: string | null;
      draft: boolean;
    }[]
  >(`/repos/${path}/releases?per_page=${limit}`);
  return (r ?? [])
    .filter((x) => !x.draft)
    .map((x) => ({
      name: x.name || x.tag_name,
      tag: x.tag_name,
      url: x.html_url,
      publishedAt: x.published_at,
      body: (x.body ?? "")
        .replace(/[#*_`>]/g, "")
        .trim()
        .slice(0, 280),
    }));
}

export interface Contributor {
  login: string;
  avatar: string;
  url: string;
}

export async function getContributors(
  path: string,
  limit = 12
): Promise<Contributor[]> {
  const r = await gh<
    { login: string; avatar_url: string; html_url: string; type: string }[]
  >(`/repos/${path}/contributors?per_page=${limit}`);
  return (r ?? [])
    .filter((c) => c.type === "User")
    .map((c) => ({ login: c.login, avatar: c.avatar_url, url: c.html_url }));
}
