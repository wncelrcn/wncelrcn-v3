import { ProjectCover } from "@/components/projects/ProjectCover";
import type { BrandedProject } from "@/lib/projects";

export function ProjectCard({ project, className }: { project: BrandedProject; className?: string }) {
  return (
    <>
      <ProjectCover project={project} className={className} />
      <h3 className="flex h-cell items-center text-subtitle font-medium">{project.title}</h3>
    </>
  );
}
