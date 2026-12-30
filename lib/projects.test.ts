import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  featuredProjects,
  projectHighlights,
  projectLinkLabel,
  projectListings,
  projects,
} from "@/lib/projects";

describe("featuredProjects", () => {
  it("reserves six homepage grid slots", () => {
    expect(featuredProjects).toHaveLength(6);
  });

  it("uses unique ids", () => {
    const ids = featuredProjects.map((slot) => slot.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe("projects", () => {
  it("lists six highlights then nine listings from newest to oldest", () => {
    expect(projectHighlights.map((project) => project.title)).toEqual([
      "Airphabets",
      "Kusho'",
      "Tala",
      "Rippl",
      "SanKa",
      "MindMap",
    ]);
    expect(projectListings.map((project) => project.title)).toEqual([
      "AdSafeCare",
      "AI Scheduling Agent",
      "MetroWatch",
      "NeuroView",
      "Breast Cancer Diagnosis",
      "EcoTrack",
      "Presenza",
      "Wizzy",
      "ClassMate",
    ]);
    expect(projects).toHaveLength(15);
  });

  it("uses unique ids", () => {
    const ids = projects.map((project) => project.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("keeps a Project as either a highlight or a listing", () => {
    for (const project of projects) {
      expect(["highlight", "listing"]).toContain(project.placement);
    }
    expect(projectHighlights.every((project) => project.placement === "highlight")).toBe(true);
    expect(projectListings.every((project) => project.placement === "listing")).toBe(true);
  });

  it("gives listings a tagline and blurb", () => {
    for (const project of projectListings) {
      expect(project.tagline?.length).toBeGreaterThan(0);
      expect(project.blurb?.length).toBeGreaterThan(0);
    }
  });

  it("gives every project a title", () => {
    for (const project of projects) {
      expect(project.title.length).toBeGreaterThan(0);
    }
  });

  it("gives every project a tech stack and a real description", () => {
    for (const project of projects) {
      expect(project.techStack?.length).toBeGreaterThan(0);
      expect(project.description?.length).toBeGreaterThan(0);
    }
    expect(JSON.stringify(projects)).not.toMatch(/lorem ipsum/i);
  });

  it("points every link at a specific page", () => {
    for (const link of projects.flatMap((project) => project.links ?? [])) {
      expect(link.href).toMatch(/^https:\/\//);
      expect(link.href).not.toBe("https://github.com");
    }
  });

  it("does not share links or media across records", () => {
    const [first, second] = projects;
    expect(first.links).not.toBe(second.links);
    expect(first.media).not.toBe(second.media);
  });
});

describe("project media", () => {
  it("gives every project a demo or figures", () => {
    for (const project of projects) expect(project.media, project.title).toBeDefined();
  });

  it("plays a demo for every highlight", () => {
    expect(projectHighlights.every((project) => project.media?.kind === "demo")).toBe(true);
  });

  it("points at files that exist", () => {
    for (const { media } of projects) {
      const files = media?.kind === "demo" ? media.clips.flatMap((clip) => [clip.video, clip.poster]) : (media?.figures.map((figure) => figure.src) ?? []);
      for (const file of files) expect(existsSync(path.join(process.cwd(), "public", file)), file).toBe(true);
    }
  });
});

describe("projectLinkLabel", () => {
  it("uses the kind label unless overridden", () => {
    expect(projectLinkLabel({ kind: "github", href: "https://github.com" })).toBe("Github");
    expect(
      projectLinkLabel({ kind: "github", href: "https://github.com", label: "Source" }),
    ).toBe("Source");
  });
});
