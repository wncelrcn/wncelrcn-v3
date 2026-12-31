"use client";

import { gsap } from "@/lib/animations/gsap";

export function loopWhenDisplayed(el: Element, build: () => void) {
  const mm = gsap.matchMedia();
  mm.add(
    {
      motion: "(prefers-reduced-motion: no-preference)",
      desktop: "(min-width: 768px)",
      mobile: "(max-width: 767px)",
    },
    (ctx) => {
      if (!ctx.conditions?.motion || el.getClientRects().length === 0) return;
      build();
    },
  );
  return () => mm.revert();
}
