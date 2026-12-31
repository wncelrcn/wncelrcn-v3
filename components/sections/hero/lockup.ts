export const heroTokens = [
  "I",
  "turn",
  "heart",
  "great",
  "ideas",
  "into",
  "things",
  "gears",
  "people",
  "actually",
  "use.",
] as const;

export type HeroToken = (typeof heroTokens)[number];

export const desktopLines = [
  heroTokens.slice(0, 5),
  heroTokens.slice(5, 9),
  heroTokens.slice(9),
] as const;

const start = 0.2;
const stagger = 0.13;

export function entranceDelay(token: HeroToken) {
  return start + heroTokens.indexOf(token) * stagger;
}

export function doodleDelay(token: "heart" | "gears") {
  const at = entranceDelay(token);
  return token === "gears" ? at + 0.35 : at;
}

export const doodleFrames = {
  mobile: {
    heart: { width: 2.2, height: 1.45, rotate: 20.26, offsetY: -0.16 },
    gears: { width: 1.9, height: 1.3, rotate: 9.55, offsetY: 0.05 },
  },
  desktop: {
    heart: { width: 2.5, height: 1.6, rotate: 20.26, offsetY: -0.28 },
    gears: { width: 2, height: 1.38, rotate: 9.55, offsetY: 0.05 },
  },
} as const;
