import type { CSSProperties, ReactNode } from "react";
import { LetterSheet, type SheetShape } from "@/components/projects/LetterSheet";
import { listingPatterns, type ListingPatternId } from "@/components/projects/listing-patterns";
import type { BrandId } from "@/lib/project-brands";

const star = "M0-10C1-3 3-1 10 0 3 1 1 3 0 10-1 3-3 1-10 0-3-1-1-3 0-10Z";

const delay = (seconds: number): CSSProperties => ({ animationDelay: `${-seconds}s` });

const sky = [
  [60, 70, 1.5], [150, 190, 0.8], [215, 60, 1], [318, 118, 0.7], [410, 44, 1.2], [505, 128, 0.8], [588, 58, 1.6], [690, 140, 1], [748, 48, 0.8],
  [92, 320, 1.1], [40, 470, 0.8], [728, 300, 1.4], [668, 420, 0.8], [762, 520, 1.1], [130, 560, 1.3], [250, 270, 0.6], [560, 250, 0.7],
] as const;

const nodes = [
  [70, 90], [190, 50], [300, 130], [420, 60], [540, 120], [660, 60], [750, 170], [40, 260], [150, 220], [640, 230], [90, 420], [730, 380], [60, 560], [760, 550],
] as const;

const links = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [0, 8], [8, 2], [7, 8], [4, 9], [9, 6], [7, 10], [9, 11], [10, 12], [11, 13], [6, 11]] as const;

const clouds = [
  [130, 0.95, 0.16, 9],
  [255, 0.6, 0.12, 52],
  [400, 1.25, 0.12, 30],
  [560, 0.8, 0.16, 74],
] as const;

export type PatternId = BrandId | ListingPatternId;

const patterns: Record<Exclude<PatternId, "kusho">, ReactNode> = {
  ...listingPatterns,
  rippl: (
    <g fill="none" stroke="#3f9a70" strokeWidth={2} transform="translate(400 330)">
      {[0, 1, 2, 3, 4, 5, 6].map((ring) => (
        <circle key={ring} r={560} className="animate-ripple" style={delay(ring * 2.4)} vectorEffect="non-scaling-stroke" />
      ))}
    </g>
  ),
  tala: (
    <>
      <path d="M60 70 215 60 318 118 410 44 588 58 690 140 728 300M60 70 92 320 40 470" fill="none" stroke="#fff" strokeOpacity={0.22} strokeWidth={1.5} />
      {sky.map(([x, y, size], index) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${size * 1.9})`}>
          <path d={star} fill="#fff" className="animate-twinkle" style={delay((index * 1.7) % 5)} />
        </g>
      ))}
    </>
  ),
  sanka: (
    <>
      <path d="M-20 420C120 350 230 400 350 360S610 300 820 370V620H-20Z" fill="#bfe5f7" />
      <path d="M-20 500C100 450 260 500 410 450S690 420 820 470V620H-20Z" fill="#a9dbf2" />
      <path d="M-20 250C60 120 170 110 230 190S330 300 420 200 560 40 650 110 720 270 830 210" fill="none" stroke="#2f6fbf" strokeOpacity={0.45} strokeWidth={4} strokeLinecap="round" strokeDasharray="4 16" className="animate-travel" />
      {[[118, 128], [420, 200], [652, 111]].map(([x, y], index) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <g className="animate-bob" style={delay(index * 1.3)}>
            <path d="M0 0C-5-12-17-20-17-33a17 17 0 0 1 34 0C17-20 5-12 0 0Z" fill="#2b5fb3" />
            <circle cy={-33} r={7} fill="#fdf6df" />
          </g>
        </g>
      ))}
    </>
  ),
  mindmap: (
    <>
      <g fill="none" strokeWidth={2} strokeLinecap="round">
        {links.map(([from, to], index) => {
          const line = `M${nodes[from].join(" ")}L${nodes[to].join(" ")}`;
          return (
            <g key={line}>
              <path d={line} stroke="#cdbff2" />
              <path d={line} stroke="#7a55d6" strokeWidth={3} pathLength={1} strokeDasharray="0.12 1.88" className="animate-signal" style={delay((index * 1.9) % 6)} />
            </g>
          );
        })}
      </g>
      {nodes.map(([x, y], index) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={index % 3 === 0 ? 11 : 7} fill={index % 3 === 0 ? "#b7a3ec" : "#d8ccf6"} />
      ))}
    </>
  ),
  airphabets: (
    <>
      {clouds.map(([y, size, opacity, start], index) => (
        <g key={y} transform={`translate(0 ${y})`}>
          <g className="animate-drift" style={{ ...delay(start), animationDuration: `${70 + index * 14}s` }}>
            <path d="M0 0C-34 0-38-44-2-46-6-90 58-104 74-64 96-96 152-80 146-40 184-42 186 0 152 0Z" transform={`scale(${size})`} fill="#fff" fillOpacity={opacity} />
          </g>
        </g>
      ))}
      <g fill="none" stroke="#fff" strokeOpacity={0.3} strokeWidth={5} strokeLinecap="round">
        {[
          "M-40 118C120 60 210 170 340 112S470 30 440 86 340 96 400 128 640 150 860 70",
          "M-40 330C90 380 200 280 330 330S560 400 860 300",
          "M-40 520C160 460 250 560 420 510S600 420 580 480 500 500 560 530 760 540 860 500",
        ].map((path, index) => (
          <path key={path} d={path} pathLength={1} strokeDasharray="0.22 0.78" className="animate-gust" style={delay(index * 2.6)} />
        ))}
      </g>
    </>
  ),
};

export function BrandPattern({ id, shape = "tall" }: { id: PatternId; shape?: SheetShape }) {
  if (id === "kusho") return <LetterSheet shape={shape} />;

  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" className="ambient absolute inset-0 -z-1 size-full" aria-hidden>
      {patterns[id]}
    </svg>
  );
}
