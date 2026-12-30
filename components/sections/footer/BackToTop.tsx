"use client";

import type { MouseEvent } from "react";
import { ArrowUp } from "lucide-react";
import { prefersReducedMotion } from "@/lib/animations/prefers-reduced-motion";

function scrollToTop(event: MouseEvent<HTMLAnchorElement>) {
  event.preventDefault();
  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "instant" : "smooth" });
}

export function BackToTop() {
  return (
    <a
      href="#top"
      onClick={scrollToTop}
      className="flex min-h-11 items-center gap-2 transition-colors hover:text-ink"
    >
      Back to top
      <ArrowUp aria-hidden="true" className="size-4" />
    </a>
  );
}
