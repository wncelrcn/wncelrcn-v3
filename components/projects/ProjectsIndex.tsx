"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { Section } from "@/components/layout/Section";
import { ProjectHighlights } from "@/components/projects/ProjectHighlights";
import { ProjectListing } from "@/components/projects/ProjectListing";
import { ProjectModal } from "@/components/projects/ProjectModal";
import { projectListings, projects } from "@/lib/projects";

export function ProjectsIndex() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = projects.find((project) => project.id === activeId) ?? null;

  return (
    <>
      <Section>
        <ScrollReveal>
          <h1 className="text-title font-medium">Projects</h1>
        </ScrollReveal>

        <ProjectHighlights onOpen={setActiveId} />
      </Section>

      <Section>
        <ul aria-label="Other projects" className="flex flex-col gap-cell">
          {projectListings.map((project, index) => (
            <li key={project.id}>
              <ScrollReveal delay={index * 0.1} y={20}>
                <ProjectListing project={project} onOpen={setActiveId} />
              </ScrollReveal>
            </li>
          ))}
        </ul>
      </Section>

      <ProjectModal project={active} onClose={() => setActiveId(null)} />
    </>
  );
}
