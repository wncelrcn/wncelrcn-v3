import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";

export function ProjectListing({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (id: string) => void;
}) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => onOpen(project.id)}
      className="plate relative grid min-h-[calc(var(--cell)*4)] w-full content-center gap-y-tick p-cell text-left transition-shadow duration-300 hover:[--line:var(--ink)] md:grid-cols-[calc(var(--cell)*5)_calc(var(--cell)*8)] md:items-center md:gap-x-cell md:py-tick"
    >
      <span className="pr-cell text-[max(28px,calc(var(--cell)*0.5))] leading-[round(up,1.2em,var(--tick))] font-semibold text-balance md:pr-0">
        {project.title}
      </span>
      <span className="flex min-w-0 flex-col">
        {project.tagline ? (
          <span className="font-serif text-entry italic">{project.tagline}</span>
        ) : null}
        {project.blurb ? (
          <span className="text-entry text-pretty">{project.blurb}</span>
        ) : null}
      </span>
      <span className="absolute top-0 right-0 flex size-(--tap) items-center justify-center md:border-b md:border-l md:border-(--guide)">
        <ArrowUpRight className="size-6" strokeWidth={1.5} aria-hidden />
      </span>
    </button>
  );
}
