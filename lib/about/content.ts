export const typewriterRoles: string[] = [
  "an AI Engineer",
  "a Builder",
  "a Problem Solver",
  "a Creative Thinker",
  "a Lifelong Learner",
];

export interface Company {
  id: string;
  name: string;
  logo: string;
  contain?: boolean;
  href?: string;
  role: string;
  type: string;
  place: string;
  dates: string;
  current?: boolean;
}

export interface Institution {
  id: string;
  name: string;
  logo: string;
  backing?: boolean;
  degree: string;
  honors: string;
}

export const workExperience: Company[] = [
  {
    id: "gotymex",
    name: "GoTymeX",
    logo: "/figma/tymex-logo.png",
    contain: true,
    href: "https://www.gotyme.com/gotyme-x",
    role: "Fresher AI Engineer",
    type: "Full-time",
    place: "Ho Chi Minh City, VN",
    dates: "Oct 2026 - Present",
    current: true,
  },
  {
    id: "neko-labs",
    name: "Neko Labs",
    logo: "/figma/neko-labs-logo.jpg",
    role: "Co-Founder",
    type: "Startup",
    place: "Manila, PH",
    dates: "Apr 2026 - Present",
    current: true,
  },
  {
    id: "gotyme-bank",
    name: "GoTyme Bank",
    logo: "/figma/gotyme-bank-logo.png",
    href: "https://www.gotyme.com.ph/",
    role: "AI Engineer Rookie",
    type: "Internship",
    place: "Manila, PH",
    dates: "Jan - Jul 2026",
  },
  {
    id: "codebility",
    name: "Codebility",
    logo: "/figma/codebility-logo.jpg",
    role: "Frontend Dev & UI/UX Trainee",
    type: "Apprenticeship",
    place: "Remote",
    dates: "Mar - Aug 2025",
  },
  {
    id: "headstarter-ai",
    name: "Headstarter",
    logo: "/figma/headstarter-ai-logo.png",
    role: "Software Engineering Fellow",
    type: "Fellowship",
    place: "Remote",
    dates: "Jul - Sep 2024",
  },
];

export const education: Institution[] = [
  {
    id: "mapua-mcl",
    name: "Mapúa Malayan Colleges Laguna",
    logo: "/figma/mmcl-logo.png",
    backing: true,
    degree: "BS in Computer Science with Specialization in Machine Learning",
    honors: "Summa Cum Laude, 1.155 GWA",
  },
];

export type AboutRun =
  | { kind: "text"; text: string }
  | { kind: "em"; text: string; frame?: true }
  | { kind: "build" }
  | { kind: "company"; id: string };

export const aboutMe: AboutRun[][] = [
  [
    { kind: "text", text: "I\u2019m an engineer who " },
    { kind: "em", text: "thinks like a designer", frame: true },
    { kind: "text", text: " and " },
    { kind: "build" },
    { kind: "em", text: "builds with intention" },
    { kind: "text", text: "." },
  ],
  [
    { kind: "text", text: "I care deeply about " },
    { kind: "em", text: "craft, clarity, and how things feel to use" },
    {
      kind: "text",
      text: ", believing that the best engineering doesn\u2019t just work on paper, it gives people their time back.",
    },
  ],
  [
    { kind: "text", text: "Right now, I\u2019m an " },
    { kind: "em", text: "AI Engineer" },
    { kind: "text", text: " at " },
    { kind: "company", id: "gotymex" },
    { kind: "text", text: ", where I build custom AI systems for the business." },
  ],
  [
    { kind: "text", text: "Outside of that, I\u2019m the " },
    { kind: "em", text: "Co-Founder" },
    { kind: "text", text: " of " },
    { kind: "company", id: "neko-labs" },
    {
      kind: "text",
      text: ", where we build and ship our own products, finding real problems, shipping fast, and making it work.",
    },
  ],
];

export function companyById(id: string): Company {
  const company = workExperience.find((item) => item.id === id);
  if (!company) throw new Error(`Unknown company: ${id}`);
  return company;
}
