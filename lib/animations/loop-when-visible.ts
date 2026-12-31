"use client";

import { gsap } from "@/lib/animations/gsap";
import { observeOnScreen } from "@/lib/animations/when-visible";

export function loopWhenVisible(el: Element, build: () => gsap.core.Animation[], watched: Element = el) {
  const mm = gsap.matchMedia();
  mm.add(
    {
      motion: "(prefers-reduced-motion: no-preference)",
      desktop: "(min-width: 768px)",
      mobile: "(max-width: 767px)",
    },
    (ctx) => {
      if (!ctx.conditions?.motion || el.getClientRects().length === 0) return;
      const loops = build();
      return observeOnScreen(watched, (onScreen) => loops.forEach((loop) => loop.paused(!onScreen)));
    },
  );
  return () => mm.revert();
}
