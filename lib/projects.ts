import { projectBrands, type BrandId, type ProjectBrand } from "@/lib/project-brands";
import { highlightCopy, listingCopy, type ListingCopy, type ProjectCopy } from "@/lib/project-copy";
import { listingMedia, type ListingId, type ProjectMedia } from "@/lib/project-media";

export type ProjectId = BrandId | ListingId;

export interface Project extends ProjectCopy {
  id: ProjectId;
  title: string;
  media: ProjectMedia;
}

export interface BrandedProject extends Project {
  id: BrandId;
  brand: ProjectBrand;
}

export interface ListedProject extends Project, ListingCopy {
  id: ListingId;
}

function highlight(id: BrandId, title: string): BrandedProject {
  const brand: ProjectBrand = projectBrands[id];
  return {
    id,
    title,
    brand,
    media: { kind: "demo", ground: brand.ground, clips: [{ device: brand.device, video: brand.demo, poster: brand.screens[0], watch: brand.watch }] },
    ...highlightCopy[id],
  };
}

function listing(id: ListingId, title: string): ListedProject {
  return { id, title, media: listingMedia[id], ...listingCopy[id] };
}

export const projectHighlights: BrandedProject[] = [
  highlight("airphabets", "Airphabets"),
  highlight("kusho", "Kusho'"),
  highlight("tala", "Tala"),
  highlight("rippl", "Rippl"),
  highlight("sanka", "SanKa"),
  highlight("mindmap", "MindMap"),
];

export const projectListings: ListedProject[] = [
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
