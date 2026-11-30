/**
 * The people behind Everyone, shown on /about. Add yourself with a PR when
 * you join. Copy marked TODO(copy) needs the person's own words.
 */
export interface TeamMember {
  name: string;
  role: string;
  /** One or two sentences, in their own voice. */
  bio: string;
  initials: string;
  /** Optional photo in /public/team. People are circles, never squares. */
  photo?: string;
  links: { label: string; href: string }[];
}

export const team: TeamMember[] = [
  {
    name: "George Arubi",
    role: "CEO / Founder",
    bio: "DJ, software engineer and product lead. I've spent my career building music-tech products, and started Everyone so artists can shape the software they depend on.", // TODO(copy)
    initials: "GA",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/george-arubi/" },
      { label: "Substack", href: "https://substack.com/@georgearubi" },
    ],
  },
];

/** The four divisions from docs/vision.md, with where each one stands. */
export const divisions = [
  {
    name: "Community",
    status: "Next",
    text: "Hackathons, keynotes, meetups and listening sessions that put artists, builders and music companies in one room.",
  },
  {
    name: "Products",
    status: "Now",
    text: "Open-source apps, experiments and infrastructure, plus the Music API Index. Built in public and tested by artists.",
  },
  {
    name: "Studio",
    status: "Now",
    text: "AI & product consulting and product development for artists, labels and music-tech teams. It funds everything else.",
  },
  {
    name: "Ventures",
    status: "Later",
    text: "Incubation, partnerships and angel investing in the teams that grow out of the community. Earned, not announced.",
  },
] as const;

/** How the divisions feed each other (docs/vision.md, "The flywheel"). */
export const flywheel = [
  {
    step: "Community",
    text: "Artists and builders share needs, ideas and problems.",
  },
  { step: "Discovery", text: "We find the gaps in today's music software." },
  {
    step: "Build",
    text: "The studio, hackathons and contributors make something.",
  },
  {
    step: "Release",
    text: "We launch it to the community and improve it together.",
  },
  {
    step: "Stewardship",
    text: "We keep it alive, make it sustainable, and back the best teams.",
  },
] as const;
