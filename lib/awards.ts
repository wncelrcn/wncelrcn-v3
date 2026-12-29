export interface AwardPhoto {
  src: string;
  alt: string;
}

export interface Award {
  id: string;
  when: string;
  event: string;
  place: string;
  blurb?: string;
  photos: AwardPhoto[];
}

const PLACEHOLDER_BLURB = "One sentence on what the team built and the part you owned.";

export const awards: Award[] = [
  {
    id: "asean-ai-hackathon",
    when: "Month 2026",
    event: "ASEAN AI Hackathon",
    place: "Top 16 Finalist",
    blurb: PLACEHOLDER_BLURB,
    photos: [],
  },
  {
    id: "ship-or-be-shipped",
    when: "Month 2025",
    event: "Ship or Be Shipped Hackathon",
    place: "Bounty Winner",
    blurb: PLACEHOLDER_BLURB,
    photos: [],
  },
  {
    id: "byte-forward",
    when: "Month 2025",
    event: "Byte Forward Hackathon",
    place: "Award Name",
    blurb: PLACEHOLDER_BLURB,
    photos: [],
  },
  {
    id: "dlsu-hackercup",
    when: "Month 2025",
    event: "DLSU Hackercup",
    place: "Award Name",
    blurb: PLACEHOLDER_BLURB,
    photos: [],
  },
];
