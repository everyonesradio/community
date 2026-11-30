export interface EventFormat {
  name: string;
  cadence: string;
  description: string;
}

export const eventFormats: EventFormat[] = [
  {
    name: "Hackathons",
    cadence: "Twice a year",
    description:
      "A weekend of artists and developers building the tools they wish existed. Briefs come from artists; the best builds join the product directory.",
  },
  {
    name: "Keynotes",
    cadence: "Quarterly",
    description:
      "Operators, founders and artists on where music and technology are actually heading. Recorded and published.",
  },
  {
    name: "Listening sessions",
    cadence: "Monthly",
    description:
      "Records on, phones down. New releases and old favourites, with a short demo slot for something the community built.",
  },
  {
    name: "Office hours",
    cadence: "Weekly, on Discord",
    description:
      "Bring a product, an idea or a contract. Get feedback from people who've shipped in music.",
  },
];
