"use client";

import { useRef } from "react";
import Image from "next/image";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { prefersReducedMotion } from "@/lib/animations/prefers-reduced-motion";
import type { MascotMove, Puppet } from "@/lib/project-brands";
import { cn } from "@/lib/utils";

gsap.registerPlugin(MotionPathPlugin);

const gusts = ["M-150 250C-90 236-60 262-10 246", "M-190 330C-120 312-70 344 0 322", "M-120 410C-70 398-40 420 10 404"];

const flight = "M-1000 1900C-200 1960 900 1500 1340 900C1620 510 1500 -110 1000 -225C660 -300 180 -270 -212 -234";
const flightTime = 2.1;
const sky = { x: -1600, y: -1000, width: 3800, height: 3600 };
const screen = { width: 1140, height: 2460 };
const share = (part: number, whole: number) => `${(part / whole) * 100}%`;
const skyBox = {
  left: share(sky.x, screen.width),
  top: share(sky.y, screen.height),
  width: share(sky.width, screen.width),
  height: share(sky.height, screen.height),
};
const puffShape = "M-58 34a36 36 0 0 1 0-72 50 50 0 0 1 94-10 41 41 0 0 1 26 82z";
const flightCurve = MotionPathPlugin.cacheRawPathMeasurements(MotionPathPlugin.getRawPath(flight));
const puffs = [0.08, 0.16, 0.5, 0.57, 0.64, 0.71, 0.78, 0.85, 0.91].map((along, index) => {
  const { x, y } = MotionPathPlugin.getPositionOnPath(flightCurve, along);
  const passed = along < 0.5 ? Math.cbrt(along / 4) : 1 - Math.cbrt((1 - along) / 4);
  return { x: Math.round(x), y: Math.round(y) + (index % 2 ? 150 : 205), size: [1.25, 0.8, 1.05][index % 3], at: passed * flightTime };
});

type Performance = (timeline: gsap.core.Timeline) => void;

const performances: Record<MascotMove, Performance> = {
  fly: (timeline) => {
    timeline
      .fromTo("[data-figure]", { xPercent: -150, yPercent: 70, rotation: -26, scale: 0.7 }, { xPercent: 0, rotation: 6, scale: 1, duration: 1.05, ease: "power3.out" }, 0)
      .to("[data-figure]", { keyframes: { yPercent: [70, -22, 0], easeEach: "sine.inOut" }, duration: 1.25 }, 0)
      .fromTo("[data-stroke]", { opacity: 0.9, strokeDashoffset: 1 }, { opacity: 0, strokeDashoffset: -1, duration: 0.8, stagger: 0.08, ease: "power2.out" }, 0.25)
      .to("[data-figure]", { rotation: 0, duration: 0.5, ease: "sine.inOut" }, 0.9)
      .to("[data-figure]", { keyframes: { yPercent: [0, -7, 0], rotation: [0, 3, 0], easeEach: "sine.inOut" }, duration: 2.6, repeat: -1 }, 1.45);
  },
  guide: (timeline) => {
    timeline
      .fromTo("[data-figure]", { xPercent: -130 }, { xPercent: 0, duration: 1.1, ease: "power1.out" }, 0)
      .to("[data-figure]", { keyframes: { rotation: [0, -7, 7, -6, 5, 0], easeEach: "sine.inOut" }, duration: 1.1 }, 0)
      .to("[data-figure]", { keyframes: { yPercent: [0, -6, 0, -6, 0, -4, 0], easeEach: "sine.inOut" }, duration: 1.1 }, 0)
      .addLabel("point", 1.15)
      .to("[data-part]", { rotation: -16, duration: 0.35, ease: "power3.out" }, "point")
      .to("[data-part='pin']", { y: "-24%", duration: 0.32, ease: "power2.out" }, "point+=0.12")
      .to("[data-part='pin']", { y: 0, duration: 0.26, ease: "power2.in" }, "point+=0.44")
      .to("[data-part]", { rotation: 7, duration: 0.18, ease: "power2.out" }, "point+=0.68")
      .to("[data-part]", { rotation: 0, duration: 0.4, ease: "power2.out" })
      .to("[data-figure]", { rotation: 4, duration: 0.45, ease: "sine.inOut" }, "point+=0.1")
      .to("[data-figure]", { rotation: 0, duration: 0.5, ease: "sine.inOut" }, "point+=0.75")
      .add(
        gsap
          .timeline({ repeat: -1, repeatDelay: 1.1 })
          .to("[data-figure]", { rotation: -5, duration: 0.45, ease: "sine.inOut" })
          .to("[data-part]", { rotation: -12, duration: 0.3, ease: "sine.inOut" }, 0.25)
          .to("[data-part]", { rotation: 8, duration: 0.3, ease: "sine.inOut" })
          .to("[data-part]", { rotation: -12, duration: 0.3, ease: "sine.inOut" })
          .to("[data-part='pin']", { y: "-18%", duration: 0.28, ease: "power2.out" }, 0.9)
          .to("[data-part='pin']", { y: 0, duration: 0.24, ease: "power2.in" })
          .to("[data-part]", { rotation: 0, duration: 0.4, ease: "power2.out" })
          .to("[data-figure]", { rotation: 0, duration: 0.5, ease: "sine.inOut" }, 1.1),
        "point+=1.9",
      );
  },
  ride: (timeline) => {
    timeline
      .to("[data-figure]", { motionPath: { path: flight }, duration: flightTime, ease: "power2.inOut" }, 0.1)
      .fromTo("[data-tilt]", { rotation: 10 }, { keyframes: { rotation: [10, 14, -12, -5, 5, 0], easeEach: "sine.inOut" }, duration: 2.5 }, 0.1)
      .to("[data-tilt]", { keyframes: { y: [0, -30, 0], easeEach: "sine.inOut" }, duration: 3, repeat: -1 }, 2.6)
      .to("[data-tilt]", { keyframes: { rotation: [0, 3.5, 0, -3, 0], easeEach: "sine.inOut" }, duration: 4.6, repeat: -1 }, 2.6);
    puffs.forEach(({ at }, index) => {
      timeline
        .fromTo(`[data-puff='${index}']`, { autoAlpha: 1, scale: 0, svgOrigin: "0 0" }, { scale: 1, duration: 0.28, ease: "power3.out" }, at + 0.16)
        .to(`[data-puff='${index}']`, { scale: 0, duration: 0.6, ease: "power2.in" }, at + 0.5);
    });
  },
};

export function MascotPuppet({ puppet, active, className }: { puppet: Puppet; active: boolean; className: string }) {
  const { body, parts, move } = puppet;
  const root = useRef<HTMLSpanElement>(null);
  const performance = useRef<gsap.core.Timeline>(null);

  useGSAP(
    () => {
      if (!active) {
        performance.current?.pause();
        return;
      }
      performance.current?.revert();
      const timeline = gsap.timeline();
      performance.current = timeline;
      timeline.set("[data-figure]", { autoAlpha: 1 }, 0);
      if (prefersReducedMotion()) return;
      performances[move](timeline);
    },
    { scope: root, dependencies: [active] },
  );

  if (move === "ride") {
    return (
      <span ref={root} className={cn("transition-opacity duration-250 ease-in motion-reduce:transition-none", !active && "opacity-0", className)}>
        <svg viewBox={`${sky.x} ${sky.y} ${sky.width} ${sky.height}`} className="absolute" style={skyBox} aria-hidden>
          {puffs.map((puff, index) => (
            <g key={puff.at} transform={`translate(${puff.x} ${puff.y}) scale(${puff.size})`}>
              <path data-puff={index} d={puffShape} className="invisible" fill="#fff" stroke="#0c1030" strokeWidth={13} strokeLinejoin="round" />
            </g>
          ))}
          <g data-figure className="invisible" transform="translate(-212 -234)">
            <g data-tilt>
              <image href={body.src} x={-355} y={-456} width={780} height={(780 * body.height) / body.width} />
            </g>
          </g>
        </svg>
      </span>
    );
  }

  return (
    <span
      ref={root}
      className={cn("transition-[opacity,translate] duration-250 ease-in motion-reduce:transition-none", !active && "translate-y-[12cqh] opacity-0", className)}
    >
      <span data-figure className="invisible isolate block origin-bottom">
        {move === "fly" ? (
          <svg viewBox={`0 0 ${body.width} ${body.height}`} className="absolute inset-0 -z-1 size-full overflow-visible" aria-hidden>
            <g fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round">
              {gusts.map((path) => (
                <path key={path} d={path} data-stroke pathLength={1} strokeDasharray="1 1" opacity={0} />
              ))}
            </g>
          </svg>
        ) : null}
        {parts.map((part) => (
          <Image
            key={part.name}
            data-part={part.name}
            src={part.src}
            alt=""
            width={body.width}
            height={body.height}
            className="absolute inset-0 size-full"
            style={{ transformOrigin: part.pivot }}
          />
        ))}
        <Image src={body.src} alt="" width={body.width} height={body.height} className="relative w-full" />
      </span>
    </span>
  );
}
