import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

interface Stroke {
  path: string;
  seconds: number;
}

const letters: Record<string, Stroke[]> = {
  A: [
    { path: "M40 0 6 100", seconds: 0.55 },
    { path: "M40 0 74 100", seconds: 0.55 },
    { path: "M19 64H61", seconds: 0.35 },
  ],
  a: [
    { path: "M42 62C30 46 4 50 4 75S30 104 42 88", seconds: 0.65 },
    { path: "M42 52V100", seconds: 0.35 },
  ],
  B: [
    { path: "M8 0V100", seconds: 0.5 },
    { path: "M8 0C66-4 66 50 8 50 78 50 78 102 8 100", seconds: 1.1 },
  ],
  b: [
    { path: "M6 0V100", seconds: 0.5 },
    { path: "M6 64C16 46 44 50 44 75S16 104 6 88", seconds: 0.65 },
  ],
  C: [{ path: "M66 20C46-12 6 0 6 50S46 112 66 80", seconds: 0.95 }],
  c: [{ path: "M42 62C30 44 4 50 4 75S30 106 42 88", seconds: 0.65 }],
  D: [
    { path: "M8 0V100", seconds: 0.5 },
    { path: "M8 0C84 0 84 100 8 100", seconds: 0.9 },
  ],
  d: [
    { path: "M42 62C30 46 4 50 4 75S30 104 42 88", seconds: 0.65 },
    { path: "M42 0V100", seconds: 0.5 },
  ],
};

const penLift = 0.16;
const nextLetter = 0.34;
const admire = 4;
const clearing = 0.8;

let clock = 0.5;
const lesson = ["Aa", "Bb", "Cc", "Dd"].map((pair) =>
  Array.from(pair, (name) => {
    const strokes = letters[name].map(({ path, seconds }) => {
      const start = clock;
      clock += seconds + penLift;
      return { path, start, end: start + seconds };
    });
    clock += nextLetter;
    return { name, strokes };
  }),
);
const cleared = clock + admire + clearing;
const cycle = cleared + 0.4;

const during = (start: number, end: number): CSSProperties => {
  const at = (share: number) => `${(((start + (end - start) * share) / cycle) * 100).toFixed(2)}%`;
  return {
    animationDuration: `${cycle.toFixed(2)}s`,
    animationTimingFunction: `linear(0 0%, 0 ${at(0)}, 0.15 ${at(0.25)}, 0.5 ${at(0.5)}, 0.85 ${at(0.75)}, 1 ${at(1)}, 1 100%)`,
  };
};

const sheets = {
  tall: {
    viewBox: "0 0 400 560",
    fit: "xMidYMid slice",
    left: -200,
    right: 600,
    height: 56,
    pitch: 82,
    first: 60,
    rows: [-3, 9],
    pairs: [
      [14, 0],
      [312, 0],
      [14, 1],
      [312, 1],
    ],
    lowercase: 92,
  },
  corner: {
    viewBox: "0 0 400 560",
    fit: "xMidYMin slice",
    left: -200,
    right: 600,
    height: 36,
    pitch: 54,
    first: 84,
    rows: [-2, 9],
    pairs: [
      [274, 0],
      [340, 0],
      [274, 1],
      [340, 1],
    ],
    lowercase: 92,
  },
  wide: {
    viewBox: "0 0 800 620",
    fit: "xMidYMid meet",
    left: -1200,
    right: 2000,
    height: 130,
    pitch: 170,
    first: 60,
    rows: [-4, 7],
    pairs: [
      [110, 0],
      [530, 0],
      [110, 2],
      [530, 2],
    ],
    lowercase: 98,
  },
};

export type SheetShape = keyof typeof sheets;

export function LetterSheet({ shape }: { shape: SheetShape }) {
  const { viewBox, fit, left, right, height, pitch, first, rows, pairs, lowercase } = sheets[shape];
  const [from, to] = rows;

  return (
    <svg viewBox={viewBox} preserveAspectRatio={fit} className="ambient absolute inset-0 -z-1 size-full overflow-visible" aria-hidden>
      <g
        className={cn(
          "transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
          shape === "tall" && "group-aria-pressed/cover:translate-y-[82px]",
        )}
      >
        {Array.from({ length: to - from }, (_, index) => first + (from + index) * pitch).map((top) => (
          <g key={top} stroke="#a9d3f5" strokeWidth={height / 65}>
            <path d={`M${left} ${top}H${right}M${left} ${top + height}H${right}`} />
            <path d={`M${left} ${top + height / 2}H${right}`} stroke="#f3b6c0" strokeDasharray={`${height / 9} ${height / 11}`} />
          </g>
        ))}
        <g
          fill="none"
          stroke="#8cc4f3"
          strokeWidth={11}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-clear motion-reduce:animate-none"
          style={during(cleared - clearing, cleared)}
        >
          {lesson.map((pair, index) => (
            <g key={pair[0].name} transform={`translate(${pairs[index][0]} ${first + pairs[index][1] * pitch}) scale(${height / 100})`}>
              {pair.map(({ name, strokes }, place) => (
                <g key={name} transform={`translate(${place * lowercase} 0)`}>
                  {strokes.map(({ path, start, end }) => (
                    <path
                      key={path}
                      d={path}
                      pathLength={1}
                      strokeDasharray="1 1.2"
                      className="animate-trace motion-reduce:animate-none"
                      style={during(start, end)}
                    />
                  ))}
                </g>
              ))}
            </g>
          ))}
        </g>
      </g>
    </svg>
  );
}
