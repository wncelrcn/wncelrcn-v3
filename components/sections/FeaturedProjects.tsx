import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { featuredProjects } from "@/lib/projects";
import { getSiteRoute } from "@/lib/site-routes";

const projectsHref = `/${getSiteRoute("projects")!.slug}`;

const placements = [
  {
    frame: "md:col-start-1 md:col-end-12 md:row-start-1 md:row-span-9",
    cover: "h-[round(var(--sheet-width)*0.86,var(--cell))] md:h-[calc(var(--cell)*8)]",
  },
  {
    frame: "w-[round(var(--sheet-width)*0.74,var(--cell))] self-end md:col-start-13 md:col-end-18 md:row-start-4 md:row-span-8 md:w-full md:self-auto",
    cover: "h-[round(var(--sheet-width)*0.98,var(--cell))] md:h-[calc(var(--cell)*7)]",
  },
  {
    frame: "w-[round(var(--sheet-width)*0.86,var(--cell))] self-start md:col-start-2 md:col-end-9 md:row-start-11 md:row-span-9 md:w-full md:self-auto",
    cover: "h-[round(var(--sheet-width)*1.08,var(--cell))] md:h-[calc(var(--cell)*8)]",
  },
  {
    frame: "md:col-start-10 md:col-end-18 md:row-start-13 md:row-span-7",
    cover: "h-[round(var(--sheet-width)*0.84,var(--cell))] md:h-[calc(var(--cell)*6)]",
  },
  {
    frame: "w-[round(var(--sheet-width)*0.86,var(--cell))] self-end md:col-start-1 md:col-end-7 md:row-start-21 md:row-span-8 md:w-full md:self-auto",
    cover: "h-[round(var(--sheet-width)*1.08,var(--cell))] md:h-[calc(var(--cell)*7)]",
  },
  {
    frame: "md:col-start-8 md:col-end-18 md:row-start-21 md:row-span-8",
    cover: "h-[round(var(--sheet-width)*0.8,var(--cell))] md:h-[calc(var(--cell)*7)]",
  },
];

export function FeaturedProjects() {
  return (
    <Section id="projects">
      <ScrollReveal>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <h2 className="text-title font-medium">Featured Projects</h2>
          <Link
            href={projectsHref}
            className="inline-flex w-fit items-center gap-1 text-lead text-muted-ink underline decoration-solid underline-offset-4 transition-[color,scale] hover:text-ink active:scale-[0.96]"
          >
            See all Projects
            <ArrowUpRight className="size-[1.1em]" aria-hidden="true" />
          </Link>
        </div>
      </ScrollReveal>

      <div className="mt-cell flex flex-col gap-y-cell [--sheet-width:calc(var(--cols)*var(--cell))] md:grid md:auto-rows-(--cell) md:grid-cols-17 md:gap-y-0">
        {featuredProjects.map((project, index) => (
          <ScrollReveal key={project.id} className={placements[index].frame} y={20}>
            <ProjectCard project={project} className={placements[index].cover} />
          </ScrollReveal>
        ))}
      </div>
    </Section>
  );
}
