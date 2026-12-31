"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import Image from "next/image";
import { Watch } from "@/components/projects/Device";
import type { WatchArt } from "@/lib/project-brands";
import { cn } from "@/lib/utils";

const visibleGap = 0.25;
const farBehind = 1;
const jumpRest = 4000;

export function WatchDemo({ watch, phone }: { watch: WatchArt; phone: RefObject<HTMLVideoElement | null> }) {
  const video = useRef<HTMLVideoElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const lead = phone.current;
    const el = video.current;
    if (!lead || !el) return;
    let starting = false;
    let lastJump = -jumpRest;

    const play = () => {
      if (starting) return;
      starting = true;
      el.play()
        .then(() => setShown(true), () => setShown(false))
        .finally(() => {
          starting = false;
        });
    };
    const follow = () => {
      if (lead.paused) return;
      if (el.paused) play();
      if (el.seeking || el.readyState < HTMLMediaElement.HAVE_FUTURE_DATA) return;
      const gap = lead.currentTime - el.currentTime;
      const now = performance.now();
      if (Math.abs(gap) > farBehind && now - lastJump > jumpRest) {
        lastJump = now;
        el.currentTime = lead.currentTime;
        return;
      }
      const correcting = el.playbackRate !== 1;
      if (!correcting && Math.abs(gap) > visibleGap) el.playbackRate = gap > 0 ? 1.25 : 0.8;
      if (correcting && gap > 0 !== el.playbackRate > 1) el.playbackRate = 1;
    };
    const pause = () => {
      el.pause();
    };
    const match = () => {
      if (!lead.paused) return;
      el.currentTime = lead.currentTime;
      if (lead.currentTime === 0) setShown(false);
    };
    lead.addEventListener("playing", follow);
    lead.addEventListener("timeupdate", follow);
    lead.addEventListener("pause", pause);
    lead.addEventListener("seeked", match);
    return () => {
      lead.removeEventListener("playing", follow);
      lead.removeEventListener("timeupdate", follow);
      lead.removeEventListener("pause", pause);
      lead.removeEventListener("seeked", match);
    };
  }, [phone]);

  return (
    <Watch>
      <Image src={watch.still} alt="" fill sizes="200px" className="object-cover" />
      <video
        ref={video}
        src={watch.demo}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
        className={cn("absolute inset-0 size-full object-cover transition-opacity duration-300", !shown && "opacity-0")}
      />
    </Watch>
  );
}
