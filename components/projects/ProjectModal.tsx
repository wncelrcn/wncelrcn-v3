"use client";

import { useRef, type ComponentType, type SVGProps } from "react";
import { FileText, Globe, Presentation, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { prefersReducedMotion } from "@/lib/animations/prefers-reduced-motion";
import { GitHubMark } from "@/components/projects/GitHubMark";
import { ProjectDemo } from "@/components/projects/ProjectDemo";
import { ProjectFigures } from "@/components/projects/ProjectFigures";
import { projectLinkLabel, type ProjectLinkKind } from "@/lib/project-copy";
import type { Project } from "@/lib/projects";

const LINK_ICONS: Record<ProjectLinkKind, ComponentType<SVGProps<SVGSVGElement>>> = {
  github: GitHubMark,
  live: Globe,
  slides: Presentation,
  pdf: FileText,
};

const SCRIM_OPEN = 0.4;

export function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const exitingRef = useRef(false);
  const pressedBackdropRef = useRef(false);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const { contextSafe } = useGSAP(
    () => {
      const dialog = dialogRef.current;
      const card = cardRef.current;
      if (!project || !dialog || !card) return;

      if (!dialog.open) dialog.showModal();
      exitingRef.current = false;

      if (prefersReducedMotion()) {
        gsap.set(dialog, { "--modal-scrim": SCRIM_OPEN });
        return;
      }

      timelineRef.current = gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .fromTo(dialog, { "--modal-scrim": 0 }, { "--modal-scrim": SCRIM_OPEN, duration: 0.3 }, 0)
        .fromTo(card, { y: 16 }, { y: 0, duration: 0.35, clearProps: "transform" }, 0)
        .fromTo(
          card.querySelector("[data-modal-media]"),
          { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, y: 0, duration: 0.35, clearProps: "transform" },
          0.05,
        )
        .fromTo(
          card.querySelectorAll("[data-modal-chunk]"),
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 0.3, stagger: 0.1, clearProps: "transform" },
          0.08,
        );
    },
    { dependencies: [project], scope: dialogRef, revertOnUpdate: true },
  );

  function requestClose() {
    const dialog = dialogRef.current;
    if (!dialog?.open || exitingRef.current) return;
    exitingRef.current = true;
    timelineRef.current?.kill();

    if (prefersReducedMotion()) {
      dialog.close();
      return;
    }

    contextSafe(() => {
      timelineRef.current = gsap
        .timeline({
          defaults: { duration: 0.15, ease: "power2.in" },
          onComplete: () => dialog.close(),
        })
        .to(dialog, { "--modal-scrim": 0 }, 0)
        .to(cardRef.current, { autoAlpha: 0, y: -12 }, 0);
    })();
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={() => {
        exitingRef.current = false;
        timelineRef.current = null;
        onClose();
      }}
      onCancel={(event) => {
        event.preventDefault();
        requestClose();
      }}
      onPointerDown={(event) => {
        pressedBackdropRef.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget && pressedBackdropRef.current) requestClose();
      }}
      className="project-modal fixed inset-0 z-[80] m-0 h-full max-h-none w-full max-w-none bg-transparent p-4 open:flex open:items-center open:justify-center"
      aria-labelledby={project ? `project-modal-${project.id}` : undefined}
    >
      {project ? (
        <div
          ref={cardRef}
          role="document"
          className="relative grid max-h-[min(90dvh,768px)] w-full plate overflow-hidden max-md:grid-rows-[auto_minmax(0,1fr)] md:grid-rows-[minmax(0,1fr)] md:w-[calc(var(--cell)*15)] md:grid-cols-[calc(var(--cell)*7)_calc(var(--cell)*8)]"
        >
          <button
            type="button"
            onClick={requestClose}
            className="plate absolute top-0 right-0 z-10 flex size-(--tap) items-center justify-center text-ink hover:[--line:var(--ink)]"
            aria-label="Close project"
          >
            <X className="size-6" />
          </button>
          <div className="scroll-slim flex min-h-0 flex-col gap-cell overflow-y-auto overscroll-contain p-cell pr-[calc(var(--cell)-14px)]">
            <h2
              data-modal-chunk
              id={`project-modal-${project.id}`}
              className="text-title font-semibold"
            >
              {project.title}
            </h2>
            <p data-modal-chunk className="font-serif text-entry italic">
              {project.techStack}
            </p>
            <p data-modal-chunk className="text-lead whitespace-pre-line text-pretty">
              {project.description}
            </p>
            <ul data-modal-chunk className="flex flex-col">
              {project.links.map((link) => {
                const Icon = LINK_ICONS[link.kind];
                return (
                  <li key={`${link.kind}-${link.href}`}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 font-serif text-base italic underline decoration-solid underline-offset-4 transition-[opacity,scale] hover:opacity-70 active:scale-[0.96]"
                    >
                      <Icon className="size-6" strokeWidth={1.5} aria-hidden />
                      {projectLinkLabel(link)}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <MediaWell key={project.id} project={project} />
        </div>
      ) : null}
    </dialog>
  );
}

function MediaWell({ project }: { project: Project }) {
  const { id, media, title } = project;

  return (
    <div
      data-modal-media
      className={cn(
        "relative order-first shrink-0 bg-ink/25 md:order-none md:h-full md:max-h-none md:min-h-[min(round(up,560px,var(--cell)),calc(90dvh-2rem))]",
        media.kind === "figures" ? "h-[54svh] max-h-[460px]" : "h-[46svh] max-h-[400px]",
      )}
    >
      {media.kind === "demo" ? <ProjectDemo id={id} title={title} media={media} /> : <ProjectFigures id={id} title={title} media={media} />}
    </div>
  );
}
