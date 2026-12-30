"use client";

import { useEffect, useRef, useState } from "react";
import { ProjectHighlight } from "@/components/projects/ProjectHighlight";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { prefersReducedMotion } from "@/lib/animations/prefers-reduced-motion";
import { observeOnce } from "@/lib/animations/when-visible";
import { projectHighlights, type BrandedProject } from "@/lib/projects";

const stagger = 0.08;

export function ProjectHighlights({ onOpen }: { onOpen: (project: BrandedProject) => void }) {
  const grid = useRef<HTMLUListElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (!grid.current) return;
    const observer = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting));
    observer.observe(grid.current);
    return () => observer.disconnect();
  }, []);

  useGSAP(
    () => {
      if (!grid.current || prefersReducedMotion()) return;
      const arrived = new Map<number, gsap.core.Timeline>();
      let nextStart = 0;
      let frame = 0;

      const playArrived = () => {
        frame = 0;
        const now = gsap.ticker.time;
        for (const [, entrance] of [...arrived].sort(([a], [b]) => a - b)) {
          const start = Math.max(now, nextStart);
          nextStart = start + stagger;
          entrance.delay(start - now).restart(true);
        }
        arrived.clear();
      };

      const stops = Array.from(grid.current.children, (cell, index) => {
        const tile = cell.querySelector("[data-tile]");
        const pattern = cell.querySelector("[data-tile-pattern]");
        const logo = cell.querySelector("[data-tile-logo]");

        const entrance = gsap
          .timeline({ paused: true })
          .set(cell, { opacity: 1 })
          .fromTo(tile, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power2.out" }, 0)
          .fromTo(tile, { scale: 0.88, y: 28 }, { scale: 1, y: 0, duration: 1.1, ease: "expo.out", clearProps: "transform" }, 0)
          .fromTo(pattern, { scale: 1.22 }, { scale: 1, duration: 1.4, ease: "expo.out", clearProps: "transform" }, 0)
          .fromTo(logo, { opacity: 0, scale: 0.9, y: 14 }, { opacity: 1, scale: 1, y: 0, duration: 0.8, ease: "expo.out", clearProps: "transform,opacity" }, 0.22);

        return observeOnce(cell, () => {
          arrived.set(index, entrance);
          frame ||= requestAnimationFrame(playArrived);
        });
      });

      return () => {
        cancelAnimationFrame(frame);
        stops.forEach((stop) => stop());
      };
    },
    { scope: grid },
  );

  return (
    <ul ref={grid} data-seen={seen} className="mt-cell grid grid-cols-1 min-[480px]:grid-cols-3 md:grid-cols-[repeat(17,var(--cell))]">
      {projectHighlights.map((project) => (
        <li key={project.id} className="awaits-entrance md:col-span-5 md:first:col-span-7 md:last:col-span-7">
          <ProjectHighlight project={project} onOpen={onOpen} />
        </li>
      ))}
    </ul>
  );
}
