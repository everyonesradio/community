/**
 * Everyone's consulting offer. Draft copy: confirm packages, durations and
 * examples before launch (docs/content-todo.md). How we're paid, including
 * partnerships, is internal: docs/vision.md and the consulting-proposal skill.
 */
export interface Practice {
  name: string;
  summary: string;
  items: string[];
}

export const practices: Practice[] = [
  {
    name: "AI & Product Consulting",
    summary:
      "Find where AI and better product thinking actually move the needle, then plan how to get there.",
    items: [
      "AI opportunity assessments",
      "Product strategy and roadmaps",
      "AI integration and workflow design",
      "Technical advisory for music-tech teams",
    ],
  },
  {
    name: "Product Development",
    summary:
      "Design and build the thing: prototypes, MVPs and the plumbing that connects music services together.",
    items: [
      "Prototypes and MVPs",
      "Music API integrations (streaming, live, analytics, metadata)",
      "Artist and music-company infrastructure",
      "Custom software and technical partnerships",
    ],
  },
];

export interface Package {
  name: string;
  length: string;
  description: string;
  outcome: string;
}

export const packages: Package[] = [
  {
    name: "AI Audit",
    length: "2 weeks",
    description:
      "A look at your catalog, workflows and data to find where AI can save time or open new products.",
    outcome:
      "A prioritized list of opportunities with effort, risk and a recommended first build.",
  },
  {
    name: "Product Sprint",
    length: "4–6 weeks",
    description:
      "From a problem to a working prototype in front of real artists or fans, using the Everyone community to test it.",
    outcome:
      "A tested prototype, the code, and a clear go / no-go on what to build next.",
  },
  {
    name: "Fractional Product Lead",
    length: "Monthly",
    description:
      "Ongoing product leadership for a music-tech team: roadmap, discovery, delivery and hiring support.",
    outcome:
      "A team shipping the right things, with someone senior steering who knows the industry.",
  },
];

export const audiences = [
  {
    name: "Artists & managers",
    text: "Tools around a release, a tour or a fanbase.",
  },
  {
    name: "Labels & distributors",
    text: "AI strategy, catalog tooling, internal products.",
  },
  {
    name: "Music-tech startups",
    text: "Product leadership, MVPs, integrations, advisory.",
  },
];

export const steps = [
  {
    name: "Intro call",
    text: "30 minutes on what you're trying to do. No pitch deck needed.",
  },
  {
    name: "Proposal",
    text: "A short written scope: outcome, timeline, price.",
  },
  {
    name: "Build",
    text: "Weekly demos. Open source by default where it makes sense.",
  },
  {
    name: "Handover",
    text: "You own what we build. Docs, code and a plan for what's next.",
  },
];
