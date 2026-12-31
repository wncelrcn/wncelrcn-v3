"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { prefersReducedMotion } from "@/lib/animations/prefers-reduced-motion";
import type { AwardPhoto } from "@/lib/awards";
import { cn } from "@/lib/utils";

const CONTROL =
  "relative flex size-(--tap) shrink-0 cursor-pointer items-center justify-center border-(--guide) text-ink focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-ink";

const ARROW = cn(CONTROL, "border-l transition-colors duration-200 hover:bg-ink/6 disabled:cursor-default disabled:text-faint-ink disabled:hover:bg-transparent");

export function AwardPhotos({ event, photos, leading }: { event: string; photos: AwardPhoto[]; leading: boolean }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef<number | null>(null);
  const [index, setIndex] = useState(0);
  const count = photos.length;

  function goTo(next: number) {
    const track = trackRef.current;
    if (!track) return;
    targetRef.current = next;
    track.scrollTo({
      left: next * track.clientWidth,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }

  function step(by: number) {
    const next = (targetRef.current ?? index) + by;
    goTo(Math.min(Math.max(next, 0), count - 1));
  }

  function followScroll(track: HTMLDivElement) {
    const nearest = Math.round(track.scrollLeft / track.clientWidth);
    if (nearest === targetRef.current) targetRef.current = null;
    setIndex(nearest);
  }

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={`${event} photos`}
      className="plate mt-tick w-full shrink-0 overflow-hidden lg:mt-0 lg:w-[calc(var(--cell)*7)]"
    >
      <div
        ref={trackRef}
        onScroll={(e) => followScroll(e.currentTarget)}
        onScrollEnd={() => {
          targetRef.current = null;
        }}
        className="flex aspect-7/5 w-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {photos.map((photo, i) => (
          <div
            key={photo.src}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            className="relative size-full shrink-0 snap-start"
          >
            <Image src={photo.src} alt={photo.alt} fill preload={leading && i === 0} sizes="(min-width: 1024px) 490px, 100vw" className="object-cover" />
          </div>
        ))}
      </div>

      {count > 1 ? (
        <div className="flex border-t border-(--guide)">
          {photos.map((photo, i) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show photo ${i + 1} of ${count}`}
              aria-current={i === index}
              className={cn(CONTROL, "group border-r")}
            >
              <Image
                src={photo.src}
                alt=""
                fill
                sizes="70px"
                className="object-cover opacity-45 transition-opacity duration-200 group-hover:opacity-80 group-aria-current:opacity-100"
              />
              <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-ink transition-transform duration-400 ease-glide group-aria-current:scale-x-100 motion-reduce:transition-none" />
            </button>
          ))}
          <p aria-live="polite" className="flex flex-1 items-center justify-center text-sm font-medium text-muted-ink tabular-nums">
            {index + 1} / {count}
          </p>
          <button type="button" onClick={() => step(-1)} disabled={index === 0} aria-label="Previous photo" className={ARROW}>
            <ChevronLeft className="size-5" />
          </button>
          <button type="button" onClick={() => step(1)} disabled={index === count - 1} aria-label="Next photo" className={ARROW}>
            <ChevronRight className="size-5" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
