"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import Image from "next/image";
import { BrandLockup } from "@/components/projects/BrandLockup";
import { BrandPattern } from "@/components/projects/BrandPattern";
import { Device } from "@/components/projects/Device";
import { MascotPuppet } from "@/components/projects/MascotPuppet";
import { WatchDemo } from "@/components/projects/WatchDemo";
import { prefersReducedMotion } from "@/lib/animations/prefers-reduced-motion";
import type { Gather, MascotMove } from "@/lib/project-brands";
import type { BrandedProject } from "@/lib/projects";
import { cn } from "@/lib/utils";

const glide = "transition-[translate,scale,rotate,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none";

const stage: Record<MascotMove, string> = {
  fly: "bottom-[8cqh] left-[2cqw] w-[44cqw] wide:bottom-[11cqh] wide:left-[7cqw] wide:w-[min(40cqw,56cqh)]",
  guide: "bottom-[3cqh] left-[2cqw] w-[42cqw] wide:left-[8cqw] wide:w-[min(38cqw,56cqh)]",
  ride: "inset-0",
};

const gathered: Record<Gather, (side: number) => CSSProperties> = {
  fold: () => ({ translate: "var(--aside) 0", scale: "0.9", opacity: 0 }),
  swoop: (side) => ({ translate: `${side * 70}cqw -70cqh`, rotate: `${side * 38}deg`, scale: "0.7", opacity: 0 }),
  stack: (side) => ({ translate: `calc(var(--aside) + ${side * 3}cqw) 8cqh`, rotate: `${side * 3}deg`, scale: "0.8", opacity: 0, transitionDelay: "0ms, 0ms, 0ms, 380ms" }),
};

export function ProjectCover({ project, className }: { project: BrandedProject; className?: string }) {
  const { brand, id, title } = project;
  const { puppet } = brand;
  const cover = useRef<HTMLButtonElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false);
  const [rolling, setRolling] = useState(false);
  const [seen, setSeen] = useState(false);
  const rides = puppet?.move === "ride";
  const laptop = brand.device === "macbook";
  const [front, ...sides] = brand.screens;

  useEffect(() => {
    const el = cover.current;
    if (!el) return;
    const plays = !prefersReducedMotion() && window.matchMedia("(hover: none)").matches;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setSeen(entry.isIntersecting);
        if (plays) setActive(entry.intersectionRatio >= 0.7);
      },
      { threshold: [0, 0.7] },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    if (active) {
      el.play().catch(() => setRolling(false));
      return;
    }
    el.pause();
    el.currentTime = 0;
  }, [active]);

  const hover = (on: boolean) => (event: PointerEvent) => {
    if (event.pointerType === "mouse" && !prefersReducedMotion()) setActive(on);
  };

  const mascot = puppet ? <MascotPuppet puppet={puppet} active={active} className={cn("absolute", stage[puppet.move])} /> : null;

  return (
    <button
      ref={cover}
      type="button"
      aria-label={`Play the ${title} demo`}
      aria-pressed={active}
      onPointerEnter={hover(true)}
      onPointerLeave={hover(false)}
      onFocus={(event) => {
        if (event.currentTarget.matches(":focus-visible") && !prefersReducedMotion()) setActive(true);
      }}
      onBlur={() => setActive(false)}
      onClick={() => setActive((on) => !on)}
      className={cn(
        "group/cover plate relative isolate block w-full cursor-pointer overflow-hidden @container-size after:pointer-events-none after:absolute after:inset-0 after:z-10 after:shadow-[inset_1px_1px_0_var(--line)] hover:[--line:var(--ink)]",
        className,
      )}
      data-seen={seen}
      style={{ backgroundColor: brand.ground }}
    >
      <BrandPattern id={id} />
      <span
        className={cn(
          "absolute inset-0 [--aside:0px] [--laptop:min(88cqw,132cqh)] [--lockup:min(12cqh,13cqw)] [--phone:min(88cqh,170cqw)] [--spread:min(var(--phone)*0.42,37cqw)]",
          puppet && !rides && (brand.watch ? "[--aside:-3cqw]" : "[--aside:12cqw]"),
          !laptop && "wide:[--aside:20cqw] wide:[--lockup:min(14cqh,12cqw)] wide:[--phone:92cqh] wide:[--spread:min(var(--phone)*0.44,31cqw)]",
        )}
      >
        {sides.map((screen, index) => {
          const side = index === 0 ? -1 : 1;
          return (
            <span
              key={screen}
              className={cn("absolute inset-0 flex items-center justify-center", glide)}
              style={
                active
                  ? gathered[brand.gather](side)
                  : { translate: `calc(var(--spread) * ${side}) ${laptop ? "1cqh" : "38cqh"}`, rotate: `${side * 6}deg`, scale: laptop ? "0.62" : undefined }
              }
            >
              <Device kind={brand.device}>
                <Image src={screen} alt="" fill sizes={laptop ? "(min-width: 768px) 420px, 60vw" : "240px"} className="object-cover object-top" />
              </Device>
            </span>
          );
        })}
        <BrandLockup
          brand={brand}
          mark={brand.nameHasLogo ? undefined : "logo"}
          className={cn(
            "absolute inset-x-0 top-0 h-[30cqh]",
            glide,
            active && (rides ? "scale-80" : "-translate-y-[12cqh] opacity-0"),
            active && !laptop && "wide:-translate-x-[24cqw] wide:opacity-100",
            active && !laptop && (puppet ? "wide:translate-y-[4cqh]" : "wide:translate-y-[35cqh]"),
          )}
        />
        <span
          className={cn(
            "absolute inset-0 flex items-center justify-center",
            glide,
            active ? cn("translate-x-(--aside)", rides && "translate-y-[10cqh] scale-84") : laptop ? "translate-y-[22cqh] scale-72" : "translate-y-[30cqh]",
          )}
        >
          <span className="relative block">
            <Device kind={brand.device}>
              <Image
                src={front}
                alt=""
                fill
                sizes={laptop ? "(min-width: 768px) 620px, 80vw" : "240px"}
                className="object-cover object-top"
              />
              <video
                ref={video}
                src={brand.demo}
                muted
                loop
                playsInline
                preload="none"
                aria-hidden
                onPlaying={() => setRolling(true)}
                className={cn(
                  "absolute inset-0 size-full object-cover object-top transition-opacity duration-300",
                  !(active && rolling) && "opacity-0",
                )}
              />
            </Device>
            {rides ? mascot : null}
          </span>
        </span>
        {brand.watch ? (
          <span
            className={cn(
              "absolute right-[3cqw] bottom-[7cqh] [--watch:min(30cqw,24cqh)] origin-bottom-right",
              glide,
              active && "translate-x-[1cqw] translate-y-[5cqh] scale-115 wide:translate-x-0",
            )}
          >
            <WatchDemo watch={brand.watch} phone={video} />
          </span>
        ) : null}
        {rides ? null : mascot}
      </span>
    </button>
  );
}
