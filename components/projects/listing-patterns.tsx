import type { ReactNode } from "react";

interface Tile {
  width: number;
  height: number;
  turn?: number;
  light?: boolean;
  mark: ReactNode;
}

const tiles = {
  "ai-scheduling-agent": { width: 64, height: 48, mark: <path d="M0 .5H64M.5 0V48" /> },
  neuroview: { width: 800, height: 620, light: true, mark: [50, 100, 150, 200, 250, 300, 350, 400, 450, 500].map((radius) => <circle key={radius} cx={400} cy={310} r={radius} />) },
  adsafecare: { width: 24, height: 24, mark: <path d="M0 .5H24" /> },
  metrowatch: { width: 56, height: 56, turn: 45, mark: <path d="M0 .5H56M.5 0V56" /> },
  presenza: { width: 24, height: 24, mark: <circle cx={12} cy={12} r={1.6} fill="currentColor" stroke="none" /> },
  ecotrack: { width: 96, height: 28, mark: <path d="M0 14C16 4 32 4 48 14S80 24 96 14" /> },
  wizzy: { width: 22, height: 22, turn: 45, light: true, mark: <path d="M.5 0V22" /> },
  "breast-cancer-diagnosis": { width: 40, height: 40, mark: <circle cx={20} cy={20} r={11} /> },
  classmate: { width: 32, height: 32, light: true, mark: <path d="M12 16H20M16 12V20" /> },
} satisfies Record<string, Tile>;

export type ListingPatternId = keyof typeof tiles;

const draw = (id: string, { width, height, turn = 0, light, mark }: Tile) => (
  <g className={light ? "text-white/18" : "text-black/10"}>
    <pattern id={`${id}-tile`} width={width} height={height} patternUnits="userSpaceOnUse" patternTransform={`rotate(${turn})`}>
      <g fill="none" stroke="currentColor" strokeWidth={1.25}>
        {mark}
      </g>
    </pattern>
    <rect width={800} height={620} fill={`url(#${id}-tile)`} />
  </g>
);

export const listingPatterns = Object.fromEntries(Object.entries(tiles).map(([id, tile]) => [id, draw(id, tile)])) as Record<ListingPatternId, ReactNode>;
