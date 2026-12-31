"use client";

import { useEffect, useRef, useState } from "react";
import { Laptop, Smartphone } from "lucide-react";
import { BrandPattern } from "@/components/projects/BrandPattern";
import { Device } from "@/components/projects/Device";
import { MediaStage } from "@/components/projects/MediaStage";
import { MediaSwitch } from "@/components/projects/MediaSwitch";
import { WatchDemo } from "@/components/projects/WatchDemo";
import { prefersReducedMotion } from "@/lib/animations/prefers-reduced-motion";
import type { DemoMedia } from "@/lib/project-media";
import type { ProjectId } from "@/lib/projects";

export function ProjectDemo({ id, title, media }: { id: ProjectId; title: string; media: DemoMedia }) {
  const { clips, ground } = media;
  const [index, setIndex] = useState(0);
  const { device, name, poster, video: src, watch } = clips[index];
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [still] = useState(() => prefersReducedMotion());

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    if (!el.hasAttribute("src")) el.src = src;
    if (!still) el.play().catch(() => setPlaying(false));
    return () => {
      el.removeAttribute("src");
      el.load();
    };
  }, [still, src]);

  return (
    <div data-seen={playing} className="absolute inset-0 isolate flex flex-col overflow-hidden" style={{ backgroundColor: ground }}>
      <BrandPattern id={id} shape="corner" />
      <MediaStage index={index} count={clips.length} onSelect={setIndex} className="[--laptop:min(86cqw,130cqh)] [--phone:min(88cqh,150cqw)]">
        <Device kind={device}>
          <video
            key={src}
            ref={video}
            src={src}
            poster={poster}
            aria-label={[title, name, "demo"].filter(Boolean).join(" ")}
            controls={still}
            muted
            loop
            playsInline
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            className="absolute inset-0 size-full object-cover object-top"
          />
        </Device>
        {watch ? (
          <span className="-ml-[4cqw] self-end pb-[8cqh] [--watch:min(26cqw,34cqh)]">
            <WatchDemo watch={watch} phone={video} />
          </span>
        ) : null}
      </MediaStage>
      {clips.length > 1 ? (
        <MediaSwitch
          label={`${title} apps`}
          options={clips.map((clip) => ({ name: clip.name ?? clip.device, icon: clip.device === "macbook" ? Laptop : Smartphone }))}
          index={index}
          onSelect={setIndex}
        />
      ) : null}
    </div>
  );
}
