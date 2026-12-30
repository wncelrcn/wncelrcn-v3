"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import Image from "next/image";
import { Watch } from "@/components/projects/Device";
import type { WatchArt } from "@/lib/project-brands";
import { cn } from "@/lib/utils";

const drift = 0.12;

export function WatchDemo({ watch, phone }: { watch: WatchArt; phone: RefObject<HTMLVideoElement | null> }) {
  const video = useRef<HTMLVideoElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const lead = phone.current;
    const el = video.current;
    if (!lead || !el) return;
    const align = () => {
      if (Math.abs(el.currentTime - lead.currentTime) > drift) el.currentTime = lead.currentTime;
    };
    const play = () => {
      align();
      el.play().then(() => setShown(true), () => setShown(false));
    };
    const pause = () => {
      el.pause();
      align();
    };
    const rewind = () => {
      align();
      if (lead.paused && lead.currentTime === 0) setShown(false);
    };
    lead.addEventListener("playing", play);
    lead.addEventListener("pause", pause);
    lead.addEventListener("timeupdate", align);
    lead.addEventListener("seeked", rewind);
    return () => {
      lead.removeEventListener("playing", play);
      lead.removeEventListener("pause", pause);
      lead.removeEventListener("timeupdate", align);
      lead.removeEventListener("seeked", rewind);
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
