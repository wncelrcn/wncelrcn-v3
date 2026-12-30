"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { MultiplayerCursor, multiplayers } from "@/components/about/MultiplayerCursor";

export const handles = [
  "-top-[5px] -left-[5px]",
  "-top-[5px] -right-[5px]",
  "-bottom-[5px] -left-[5px]",
  "-bottom-[5px] -right-[5px]",
];

export function SelectionFrame({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [size, setSize] = useState("");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new ResizeObserver(() => {
      const { width, height } = el.getBoundingClientRect();
      setSize(`${Math.round(width)} × ${Math.round(height)}`);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <span
      ref={ref}
      data-selection-frame
      className="relative mx-[0.06em] inline-block px-[0.18em] whitespace-nowrap"
    >
      {children}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 border-[1.5px] border-spark font-sans text-xs leading-none font-medium text-accent-surface"
      >
        {handles.map((position) => (
          <span
            key={position}
            className={`absolute size-[9px] border-[1.5px] border-spark bg-accent-surface ${position}`}
          />
        ))}
        {size && (
          <span className="absolute top-[calc(100%+8px)] hidden lg:block left-1/2 -translate-x-1/2 rounded-[4px] bg-spark px-[7px] py-1 tabular-nums">
            {size}
          </span>
        )}
      </span>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 font-sans text-xs leading-none font-medium tracking-normal"
      >
        {multiplayers.map((player) => (
          <MultiplayerCursor key={player.name} {...player} />
        ))}
      </span>
    </span>
  );
}
