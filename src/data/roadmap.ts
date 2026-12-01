/**
 * Public roadmap shown on /roadmap. The long-form version with rationale,
 * metrics and open questions lives in docs/roadmap.md. Keep them in sync.
 */
export type PhaseStatus = "now" | "next" | "later";

export interface Phase {
  id: string;
  name: string;
  window: string;
  status: PhaseStatus;
  goal: string;
  tracks: { label: string; items: string[] }[];
}

export const phases: Phase[] = [
  {
    id: "00",
    name: "Foundation",
    window: "Winter 2026 → Q1 2027",
    status: "now",
    goal: "Say clearly who we are, and make every existing product easy to find, try and fork.",
    tracks: [
      {
        label: "Site",
        items: [
          "Desktop-style home, light & dark",
          "Mission page: community, products, consulting",
          "Music API Index with search",
          "Products directory mirroring GitHub",
        ],
      },
      {
        label: "Content",
        items: [
          "Start the Substack: two posts a month",
          "Write up the story behind each product",
        ],
      },
      {
        label: "Consulting",
        items: [
          "Package the AI & product consulting offer, plus a /services page",
          "First two paid engagements",
        ],
      },
    ],
  },
  {
    id: "01",
    name: "Community",
    window: "2027 H1",
    status: "next",
    goal: "Get artists and developers in a room, physical or digital, at a regular rhythm.",
    tracks: [
      {
        label: "Events",
        items: [
          "Monthly listening session + demo night",
          "First Everyone hackathon",
          "Keynote series with music-tech operators",
        ],
      },
      {
        label: "Products",
        items: [
          "Take FanSync and Algorhythm to v1",
          "Shared app template and contributor guide",
          "Artist feedback sessions for every release",
        ],
      },
    ],
  },
  {
    id: "02",
    name: "The Directory",
    window: "2027 H2",
    status: "later",
    goal: "One home for music software that artists have actually tried.",
    tracks: [
      {
        label: "Platform",
        items: [
          "Launch day for community products, Product Hunt style",
          "'Tried & tested' artist reviews",
          "Open submissions to the API Index and directory",
          "Artist and builder profiles",
          "Every product exposes its features as an API / agent tool",
        ],
      },
    ],
  },
  {
    id: "03",
    name: "The Agent",
    window: "2028",
    status: "later",
    goal: '"I wish my Spotify did…" becomes a pull request.',
    tracks: [
      {
        label: "AI",
        items: [
          "Artists describe what they want in plain language",
          "An agent turns it into issues and PRs on open-source apps",
          "Per-artist forks and personalization, MySpace-style",
          "A shared music-infra SDK under every app",
        ],
      },
    ],
  },
  {
    id: "04",
    name: "Partnerships",
    window: "2028+",
    status: "later",
    goal: "Grow alongside the teams we work with and the builders who come up in the community.",
    tracks: [
      {
        label: "Partnerships",
        items: [
          "Long-term partnerships with the startups we work with",
          "Spin out products that find traction",
          "Angel cheques once there's a track record",
        ],
      },
    ],
  },
];
