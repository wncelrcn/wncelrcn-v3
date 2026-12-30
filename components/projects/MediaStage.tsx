"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { prefersReducedMotion } from "@/lib/animations/prefers-reduced-motion";
import { cn } from "@/lib/utils";

const swipe = 48;

interface MediaStageProps {
  index: number;
  count: number;
  onSelect: (index: number) => void;
  className?: string;
  children: ReactNode;
}

export function MediaStage({ index, count, onSelect, className, children }: MediaStageProps) {
  const stage = useRef<HTMLDivElement>(null);
  const from = useRef(index);
  const touch = useRef(0);

  useGSAP(
    () => {
      const direction = Math.sign(index - from.current);
      from.current = index;
      if (!direction || prefersReducedMotion()) return;
      gsap.from(stage.current, { xPercent: 14 * direction, autoAlpha: 0, duration: 0.5, ease: "expo.out", clearProps: "all" });
    },
    { dependencies: [index] },
  );

  return (
    <div
      className="min-h-0 w-full flex-1 touch-pan-y @container-size"
      onTouchStart={(event) => {
        touch.current = event.touches[0].clientX;
      }}
      onTouchEnd={(event) => {
        const moved = event.changedTouches[0].clientX - touch.current;
        const next = index - Math.sign(moved);
        if (Math.abs(moved) > swipe && next >= 0 && next < count) onSelect(next);
      }}
    >
      <div ref={stage} className={cn("flex size-full items-center justify-center", className)}>
        {children}
      </div>
    </div>
  );
}
