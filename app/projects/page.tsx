import type { Metadata } from "next";
import { ProjectsIndex } from "@/components/projects/ProjectsIndex";

export const metadata: Metadata = {
  title: "Projects",
  description: "A closer look at what Wince Larcen Rivano has built.",
};

export default function ProjectsPage() {
  return <ProjectsIndex />;
}
