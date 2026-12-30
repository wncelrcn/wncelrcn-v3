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

export const awards: Award[] = [
  {
    id: "graduation",
    when: "Dec 2026",
    event: "Mapúa Malayan Colleges Laguna",
    place: "Summa Cum Laude",
    blurb:
      "I finished my BS in Computer Science, with a specialization in Machine Learning, at a GWA of 1.155.",
    photos: [
      {
        src: "/awards/graduation-diploma.webp",
        alt: "Diploma of Wince Larcen M. Rivano for the Bachelor of Science in Computer Science, Summa Cum Laude, with a gold Mapúa medal",
      },
      {
        src: "/awards/graduation-flowers.webp",
        alt: "Wince in a graduation gown with a bouquet of flowers on the lawn outside the venue",
      },
      {
        src: "/awards/graduation-medal.webp",
        alt: "Wince in a graduation gown holding up a medal in front of flowering shrubs",
      },
    ],
  },
  {
    id: "asean-ai-hackathon",
    when: "Jul 2026",
    event: "ASEAN AI Hackathon",
    place: "Top 16 Finalist",
    blurb:
      "Out of 200+ teams across Southeast Asia, we reached the final round of the AI in Education track with Airphabets, a smartwatch app that teaches kids to write letters in the air.",
    photos: [
      {
        src: "/awards/asean-team.webp",
        alt: "The four members of JojiTech in red Mapúa hoodies in front of the Mapúa Malayan Colleges Laguna sign",
      },
      {
        src: "/awards/asean-top-16.webp",
        alt: "Top 16 poster of the ASEAN AI Hackathon for JojiTech, in the AI in Education track with Airphabets",
      },
      {
        src: "/awards/asean-top-40.webp",
        alt: "Top 40 announcement of the ASEAN AI Hackathon for JojiTech, with a score of 8.4125 in the AI in Education track",
      },
      {
        src: "/awards/asean-certificate.webp",
        alt: "Certificate of Achievement for Wince Larcen M. Rivano as a Top 16 finalist of the ASEAN AI Hackathon 2026",
      },
    ],
  },
  {
    id: "ship-or-be-shipped",
    when: "Dec 2025",
    event: "Ship or Be Shipped Hackathon",
    place: "Bounty Winner",
    blurb:
      "In 24 hours, we built AdSafeCare for GoRocky. It checks healthcare ads against compliance rules and suggests a safer rewrite.",
    photos: [
      {
        src: "/awards/ship-badges.webp",
        alt: "Four hands holding the hacker badges of the team",
      },
      {
        src: "/awards/ship-team.webp",
        alt: "The team of four at the Ship or Be Shipped Hackathon venue",
      },
    ],
  },
  {
    id: "byte-forward",
    when: "Oct 2025",
    event: "Byte Forward Hackathon",
    place: "South Luzon Champion, National Top 6",
    blurb:
      "SanKa, our AI travel companion for the Philippines, won the South Luzon leg and took us to the national finals.",
    photos: [
      {
        src: "/awards/byte-forward-stage.webp",
        alt: "Jojinatics on stage with the organizers and the first place check",
      },
      {
        src: "/awards/byte-forward-check.webp",
        alt: "Jojinatics holding the first place check in front of the Byte Forward screen",
      },
      {
        src: "/awards/byte-forward-team.webp",
        alt: "Jojinatics with the first place check for 50,000 pesos at the Byte Forward Hackathon",
      },
      {
        src: "/awards/byte-forward-certificate.webp",
        alt: "Certificate for Wince Larcen Rivano from the final pitch of the Byte Forward Hackathon in October 2025",
      },
    ],
  },
  {
    id: "warframes",
    when: "Mar 2025",
    event: "UPLB Warframes: Web Design Competition",
    place: "3rd Place",
    blurb:
      "We designed a web app prototype that turns reading comprehension data into a clear picture of the literacy crisis in the Philippines.",
    photos: [
      {
        src: "/awards/warframes-third-place.webp",
        alt: "Third place poster for Team Peanut and Butter with the winning entry, Words That Shape Reality",
      },
      {
        src: "/awards/warframes-entry.webp",
        alt: "Screens of the winning entry on the third place poster",
      },
    ],
  },
  {
    id: "codechum",
    when: "Nov 2024",
    event: "CodeChum National Programming Challenge",
    place: "5th Place, Group Stage 3",
    blurb:
      "A national contest where teams from partner schools race to solve LeetCode-style problems on data structures and algorithms.",
    photos: [
      {
        src: "/awards/codechum-group-stage.webp",
        alt: "List of the Group Stage 3 finalists, including Mapúa Malayan Colleges Laguna",
      },
      {
        src: "/awards/codechum-certificate.webp",
        alt: "Certificate for 5th place in Group Stage 3 of the CodeChum National Programming Challenge 2024",
      },
    ],
  },
];
