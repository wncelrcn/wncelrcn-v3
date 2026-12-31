"use client";

import { useRef } from "react";
import { MousePointer2 } from "lucide-react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { loopWhenVisible } from "@/lib/animations/loop-when-visible";
import { cn } from "@/lib/utils";

const CYCLE = 12;

interface CursorStop {
  at: number;
  x: number;
  y: number;
}

interface Multiplayer {
  name: string;
  color: string;
  label: string;
  owner?: true;
  visit?: { from: number; to: number };
  start: Omit<CursorStop, "at">;
  stops: CursorStop[];
}

export const multiplayers: Multiplayer[] = [
  {
    name: "Designer",
    color: "#8638e5",
    label: "#ffffff",
    start: { x: 3, y: 72 },
    stops: [
      { at: 1.6, x: 12, y: 90 },
      { at: 4.2, x: 5, y: 66 },
      { at: 7.4, x: 1, y: 88 },
      { at: 10.2, x: 3, y: 72 },
    ],
  },
  {
    name: "Engineer",
    color: "#0e8a4b",
    label: "#ffffff",
    visit: { from: 0.8, to: 4.8 },
    start: { x: 40, y: 88 },
    stops: [
      { at: 1.4, x: 48, y: 68 },
      { at: 3.4, x: 37, y: 80 },
    ],
  },
  {
    name: "Founder",
    color: "#d9480f",
    label: "#ffffff",
    visit: { from: 6.6, to: 10.8 },
    start: { x: 46, y: 70 },
    stops: [
      { at: 7.2, x: 36, y: 86 },
      { at: 9.2, x: 44, y: 66 },
    ],
  },
  {
    name: "Wince",
    color: "var(--spark)",
    label: "var(--accent-surface)",
    owner: true,
    start: { x: 82, y: 76 },
    stops: [
      { at: 2.4, x: 91, y: 90 },
      { at: 5.4, x: 78, y: 68 },
      { at: 8.4, x: 88, y: 84 },
      { at: 11, x: 82, y: 76 },
    ],
  },
];

export function MultiplayerCursor({ name, color, label, owner, visit, start, stops }: Multiplayer) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el?.parentElement) return;

      return loopWhenVisible(el, () => {
        const tour = gsap.timeline({ repeat: -1 });
        tour.set(el, { left: `${start.x}%`, top: `${start.y}%` }, 0);
        for (const { at, x, y } of stops) {
          tour
            .to(el, { left: `${x}%`, duration: 0.9, ease: "power3.inOut" }, at)
            .to(el, { top: `${y}%`, duration: 0.9, ease: "sine.inOut" }, at);
        }
        if (visit) {
          tour
            .to(el, { opacity: 1, duration: 0.25, ease: "power2.out" }, visit.from)
            .to(el, { opacity: 0, duration: 0.25, ease: "power2.in" }, visit.to);
        }
        tour.set({}, {}, CYCLE);
        return [tour];
      }, el.parentElement);
    },
    { scope: ref },
  );

  return (
    <span
      ref={ref}
      className="absolute origin-top-left max-[1400px]:scale-80"
      style={{ left: `${start.x}%`, top: `${start.y}%`, opacity: visit ? 0 : 1, color: label }}
    >
      <MousePointer2 className="absolute -top-[3px] -left-[3px] size-6 drop-shadow-sm" style={{ fill: color }} strokeWidth={1.75} />
      <span
        className={cn("absolute top-[14px] left-[15px] rounded-[5px] px-[7px] py-[5px]", owner ? "max-md:left-[7px]" : "max-xl:hidden")}
        style={{ backgroundColor: color }}
      >
        {name}
      </span>
    </span>
  );
}
