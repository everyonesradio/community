/**
 * Everyone's consulting offer, written as one path: strategy, build, run.
 * Draft copy: confirm steps, lengths and examples before launch
 * (docs/content-todo.md). How we're paid, including partnerships, is
 * internal: docs/vision.md and the consulting-proposal skill.
 */

export const intro = {
  title: "Music software, built with you and owned by you.",
  highlight: "owned by you.",
  text: "AI & product consulting and product development for artists, labels and music-tech teams. Start with strategy, build what you need, then keep it running. Take one step or the whole path.",
};

export type Stage = "Strategy" | "Build" | "Run";

export interface PathStep {
  stage: Stage;
  name: string;
  /** One plain promise */
  promise: string;
  length: string;
  included: string[];
  /** Real work only: our own products until client work can be named */
  example?: { text: string; href: string };
}

export const path: PathStep[] = [
  {
    stage: "Strategy",
    name: "AI & Product Audit",
    promise: "Find out where AI and better product work actually pay off.",
    length: "2 weeks",
    included: [
      "A look at your catalog, workflows, data and tools",
      "Opportunities ranked by effort, risk and payoff",
      "A product roadmap and a recommended first build",
    ],
    example: {
      text: "Algorhythm: AI that helps collectors catalog a shelf of records",
      href: "/products/algorhythm",
    },
  },
  {
    stage: "Build",
    name: "Product Sprint",
    promise: "From a problem to a working prototype in front of real fans.",
    length: "4–6 weeks",
    included: [
      "Discovery with your team",
      "Design and a working prototype",
      "Testing with artists and fans from the Everyone community",
      "The code and a clear go / no-go on what to build next",
    ],
    example: {
      text: "FanSync: tools for artists to own their fan relationships",
      href: "/products/fan-sync",
    },
  },
  {
    stage: "Build",
    name: "Integrations & Infrastructure",
    promise: "Connect the services your music already runs on.",
    length: "Scoped per project",
    included: [
      "Streaming, live, analytics and metadata APIs",
      "Data pipelines and dashboards you can read",
      "Artist and label infrastructure, open source by default",
    ],
    example: {
      text: "The Music API Index: every music API we've worked with, in one place",
      href: "/music-apis",
    },
  },
  {
    stage: "Run",
    name: "Fractional Product Lead",
    promise: "Senior product leadership, without the full-time hire.",
    length: "Monthly",
    included: [
      "Roadmap, discovery and delivery with your team",
      "Looking after what we built after launch",
      "Hiring support when you're ready to grow the team",
    ],
  },
];

export const unsure = {
  title: "Not sure where to start?",
  text: "Tell us what you're working on and we'll help you find the right step. Pricing is scoped per project.",
};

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

export const reasons = [
  {
    name: "We're in the industry",
    text: "Years of building music products, not a generalist agency learning on your budget.",
  },
  {
    name: "Artists on tap",
    text: "Prototypes get tested by real artists and fans from the Everyone community.",
  },
  {
    name: "You own it",
    text: "The code, the data and the decisions. Open source when you want it to be.",
  },
];
