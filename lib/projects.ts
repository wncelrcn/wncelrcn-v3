import { projectBrands, type BrandId, type ProjectBrand } from "@/lib/project-brands";
import { projectCopy, type ProjectCopyId } from "@/lib/project-copy";
import { listingMedia, type ProjectMedia } from "@/lib/project-media";

export type ProjectPlacement = "highlight" | "listing";

export type ProjectLinkKind = "github" | "live" | "figma" | "slides" | "pdf" | "colab";

export interface ProjectLink {
  kind: ProjectLinkKind;
  href: string;
  label?: string;
}

export interface Project {
  id: string;
  title: string;
  placement: ProjectPlacement;
  tagline?: string;
  blurb?: string;
  techStack?: string;
  description?: string;
  links?: ProjectLink[];
  media?: ProjectMedia;
}

export const PROJECT_LINK_LABELS: Record<ProjectLinkKind, string> = {
  github: "Github",
  live: "Live site",
  figma: "Figma",
  slides: "Slides",
  pdf: "PDF",
  colab: "Colab",
};

export function projectLinkLabel(link: ProjectLink): string {
  return link.label ?? PROJECT_LINK_LABELS[link.kind];
}

export interface BrandedProject extends Project {
  id: BrandId;
  brand: ProjectBrand;
}

function highlight(id: BrandId, title: string): BrandedProject {
  const brand: ProjectBrand = projectBrands[id];
  return {
    id,
    title,
    placement: "highlight",
    brand,
    media: { kind: "demo", ground: brand.ground, pattern: id, clips: [{ device: brand.device, video: brand.demo, poster: brand.screens[0], watch: brand.watch }] },
    ...projectCopy[id],
  };
}

function listing(id: ProjectCopyId, title: string): Project {
  return { id, title, placement: "listing", media: listingMedia[id], ...projectCopy[id] };
}

export const projectHighlights: BrandedProject[] = [
  highlight("airphabets", "Airphabets"),
  highlight("kusho", "Kusho'"),
  highlight("tala", "Tala"),
  highlight("rippl", "Rippl"),
  highlight("sanka", "SanKa"),
  highlight("mindmap", "MindMap"),
];

export const featuredProjects = projectHighlights;

export const projectListings: Project[] = [
  listing("adsafecare", "AdSafeCare"),
  listing("ai-scheduling-agent", "AI Scheduling Agent"),
  listing("metrowatch", "MetroWatch"),
  listing("neuroview", "NeuroView"),
  listing("breast-cancer-diagnosis", "Breast Cancer Diagnosis"),
  listing("ecotrack", "EcoTrack"),
  listing("presenza", "Presenza"),
  listing("wizzy", "Wizzy"),
  listing("classmate", "ClassMate"),
];

export const projects: Project[] = [...projectHighlights, ...projectListings];
