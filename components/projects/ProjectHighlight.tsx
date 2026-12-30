import { ArrowUpRight } from "lucide-react";
import { BrandLockup } from "@/components/projects/BrandLockup";
import { BrandPattern } from "@/components/projects/BrandPattern";
import type { BrandedProject } from "@/lib/projects";

export function ProjectHighlight({
  project,
  onOpen,
}: {
  project: BrandedProject;
  onOpen: (id: string) => void;
}) {
  const { brand, id, title } = project;

  return (
    <button
      type="button"
      data-tile
      aria-label={title}
      aria-haspopup="dialog"
      onClick={() => onOpen(id)}
      className="group/tile plate relative isolate block h-[calc(var(--cell)*5)] w-full cursor-pointer overflow-hidden @container-size after:pointer-events-none after:absolute after:inset-0 after:shadow-[inset_1px_1px_0_var(--line)] hover:[--line:var(--ink)] focus-visible:z-10 lg:h-[calc(var(--cell)*4)]"
      style={{ backgroundColor: brand.ground }}
    >
      <span data-tile-pattern className="absolute inset-0 -z-1">
        <BrandPattern id={id} shape="wide" />
      </span>
      <span data-tile-logo className="block size-full">
        <BrandLockup
          brand={brand}
          mark={brand.nameHasLogo ? undefined : "logo"}
          className="size-full [--lockup:min(25cqh,17cqw)]"
        />
      </span>
      <span className="absolute right-0 bottom-0 flex size-(--tap) items-center justify-center bg-accent-surface text-ink transition-[clip-path] duration-300 ease-out [clip-path:inset(0)] motion-reduce:transition-none [@media(hover:hover)]:[clip-path:inset(100%_0_0_100%)] [@media(hover:hover)]:group-hover/tile:[clip-path:inset(0)] [@media(hover:hover)]:group-focus-visible/tile:[clip-path:inset(0)]">
        <ArrowUpRight className="size-6" strokeWidth={1.5} aria-hidden />
      </span>
    </button>
  );
}
