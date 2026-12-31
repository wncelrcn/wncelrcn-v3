"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { useHydrating } from "@/lib/animations/use-hydrating";
import { alreadyRead, observeOnce } from "@/lib/animations/when-visible";
import { prefersReducedMotion } from "@/lib/animations/prefers-reduced-motion";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  y?: number;
  delay?: number;
}

export function ScrollReveal({ children, className, y = 40, delay = 0 }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const hydrating = useHydrating();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      if (prefersReducedMotion()) {
        gsap.set(el, { opacity: 1, y: 0 });
        return;
      }

      if (hydrating && alreadyRead(el)) return;

      gsap.set(el, { opacity: 0, y });

      return observeOnce(el, () => {
        gsap.to(el, { opacity: 1, y: 0, duration: 0.8, delay, ease: "power3.out" });
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
