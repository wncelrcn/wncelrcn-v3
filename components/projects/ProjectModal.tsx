"use client";

import { useEffect, useRef, type ComponentType, type SVGProps } from "react";
import {
  FileText,
  Globe,
  NotebookPen,
  PenTool,
  Presentation,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { prefersReducedMotion } from "@/lib/animations/prefers-reduced-motion";
import { GitHubMark } from "@/components/projects/GitHubMark";
import { ProjectDemo } from "@/components/projects/ProjectDemo";
import { ProjectFigures } from "@/components/projects/ProjectFigures";
import {
  projectLinkLabel,
  type Project,
  type ProjectLinkKind,
} from "@/lib/projects";

const LINK_ICONS: Record<ProjectLinkKind, ComponentType<SVGProps<SVGSVGElement>>> = {
  github: GitHubMark,
  live: Globe,
  figma: PenTool,
  slides: Presentation,
  pdf: FileText,
  colab: NotebookPen,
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
  const ignoreCloseRef = useRef(false);
  const scrimRef = useRef({ value: 0 });
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const dialog = dialogRef.current;
      const card = cardRef.current;
      if (!project || !dialog) return;

      if (!dialog.open) dialog.showModal();
      exitingRef.current = false;

      const applyScrim = () => {
        dialog.style.setProperty("--modal-scrim", String(scrimRef.current.value));
      };

      if (!card) {
        scrimRef.current.value = SCRIM_OPEN;
        applyScrim();
        return;
      }

      const chunks = card.querySelectorAll<HTMLElement>("[data-modal-chunk]");
      const media = card.querySelector<HTMLElement>("[data-modal-media]");

      if (prefersReducedMotion()) {
        scrimRef.current.value = SCRIM_OPEN;
        applyScrim();
        gsap.set(card, { autoAlpha: 1, y: 0 });
        if (chunks.length) gsap.set(chunks, { autoAlpha: 1, y: 0 });
        if (media) gsap.set(media, { autoAlpha: 1, y: 0 });
        return;
      }

      scrimRef.current.value = 0;
      applyScrim();
      gsap.set(card, { autoAlpha: 1, y: 16 });
      if (chunks.length) gsap.set(chunks, { autoAlpha: 0, y: 12 });
      if (media) gsap.set(media, { autoAlpha: 0, y: 16 });

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      timelineRef.current = tl;
      tl.to(scrimRef.current, { value: SCRIM_OPEN, duration: 0.3, onUpdate: applyScrim }, 0);
      tl.to(card, { y: 0, duration: 0.35, clearProps: "transform" }, 0);
      if (media) {
        tl.to(media, { autoAlpha: 1, y: 0, duration: 0.35, clearProps: "transform" }, 0.05);
      }
      if (chunks.length) {
        tl.to(
          chunks,
          { autoAlpha: 1, y: 0, duration: 0.3, stagger: 0.1, clearProps: "transform" },
          0.08,
        );
      }
    },
    { dependencies: [project], scope: dialogRef },
  );

  function requestClose() {
    const dialog = dialogRef.current;
    const card = cardRef.current;
    if (!dialog?.open || exitingRef.current) return;
    exitingRef.current = true;

    const applyScrim = () => {
      dialog.style.setProperty("--modal-scrim", String(scrimRef.current.value));
    };

    timelineRef.current?.kill();
    gsap.killTweensOf([card, scrimRef.current]);
    if (card) {
      gsap.killTweensOf(card.querySelectorAll("[data-modal-chunk], [data-modal-media]"));
    }

    if (prefersReducedMotion() || !card) {
      dialog.close();
      return;
    }

    timelineRef.current = gsap
      .timeline({
        defaults: { duration: 0.15, ease: "power2.in" },
        onComplete: () => dialog.close(),
      })
      .to(scrimRef.current, { value: 0, onUpdate: applyScrim }, 0)
      .to(card, { autoAlpha: 0, y: -12 }, 0);
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    return () => {
      timelineRef.current?.kill();
      if (!dialog?.open) return;
      ignoreCloseRef.current = true;
      dialog.close();
    };
  }, []);

  function handleDialogClose() {
    exitingRef.current = false;
    if (ignoreCloseRef.current) {
      ignoreCloseRef.current = false;
      return;
    }
    onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={handleDialogClose}
      onCancel={(event) => {
        event.preventDefault();
        requestClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) requestClose();
      }}
      className={cn(
        "project-modal fixed inset-0 z-[80] m-0 h-full max-h-none w-full max-w-none bg-transparent p-4",
        "open:flex open:items-center open:justify-center",
      )}
      aria-labelledby={project ? `project-modal-${project.id}` : undefined}
    >
      {project ? (
        <div
          ref={cardRef}
          role="document"
          className="relative grid max-h-[min(90dvh,768px)] w-full plate overflow-hidden max-md:grid-rows-[auto_minmax(0,1fr)] md:grid-rows-[minmax(0,1fr)] md:w-[calc(var(--cell)*15)] md:grid-cols-[calc(var(--cell)*7)_calc(var(--cell)*8)]"
          onClick={(event) => event.stopPropagation()}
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
            {project.techStack ? (
              <p
                data-modal-chunk
                className="font-serif text-entry italic"
              >
                {project.techStack}
              </p>
            ) : null}
            {project.description ? (
              <p
                data-modal-chunk
                className="text-lead whitespace-pre-line text-pretty"
              >
                {project.description}
              </p>
            ) : null}
            {project.links?.length ? (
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
            ) : null}
          </div>

          <MediaWell key={project.id} project={project} />
        </div>
      ) : null}
    </dialog>
  );
}

function MediaWell({ project }: { project: Project }) {
  const { media, title } = project;

  return (
    <div
      data-modal-media
      className={cn(
        "relative order-first shrink-0 bg-ink/25 md:order-none md:h-full md:max-h-none md:min-h-[min(round(up,560px,var(--cell)),calc(90dvh-2rem))]",
        media?.kind === "figures" ? "h-[54svh] max-h-[460px]" : "h-[46svh] max-h-[400px]",
      )}
    >
      {media?.kind === "demo" ? <ProjectDemo title={title} media={media} /> : null}
      {media?.kind === "figures" ? <ProjectFigures title={title} media={media} /> : null}
    </div>
  );
}
