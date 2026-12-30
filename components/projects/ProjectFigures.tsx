"use client";

import { useState } from "react";
import Image from "next/image";
import { BrandPattern } from "@/components/projects/BrandPattern";
import { MediaStage } from "@/components/projects/MediaStage";
import { MediaSwitch } from "@/components/projects/MediaSwitch";
import type { FigureMedia } from "@/lib/project-media";
import type { ProjectId } from "@/lib/projects";

export function ProjectFigures({ id, title, media }: { id: ProjectId; title: string; media: FigureMedia }) {
  const { figures, ground } = media;
  const [index, setIndex] = useState(0);
  const { src, alt, width, height, caption } = figures[index];

  return (
    <div className="absolute inset-0 isolate flex flex-col overflow-hidden" style={{ backgroundColor: ground }}>
      <BrandPattern id={id} shape="corner" />
      <MediaStage index={index} count={figures.length} onSelect={setIndex}>
        <div className="bg-white p-[2cqw] shadow-[0_14px_30px_-12px_rgb(0_0_0/0.35)]">
          <Image
            key={src}
            src={src}
            alt={alt}
            width={width}
            height={height}
            sizes="(min-width: 768px) 600px, 100vw"
            className="block"
            style={{ width: `min(76cqw, ${((78 * width) / height).toFixed(1)}cqh)`, height: "auto" }}
          />
        </div>
      </MediaStage>
      <p aria-live="polite" className="relative z-10 grid min-h-24 shrink-0 items-center border-t border-(--guide) bg-accent-surface px-5 py-3 text-sm leading-normal text-pretty text-ink md:px-6 md:text-base">
        {caption}
      </p>
      <MediaSwitch label={`${title} results`} options={figures} index={index} onSelect={setIndex} />
    </div>
  );
}
