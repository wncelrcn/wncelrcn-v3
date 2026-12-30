import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { projectBrands } from "@/lib/project-brands";
import { projectLinkLabel } from "@/lib/project-copy";
import { listingMedia } from "@/lib/project-media";
import { projectHighlights, projectListings } from "@/lib/projects";

const projects = [...projectHighlights, ...projectListings];

describe("projects", () => {
  it("shows every brand and every listing once", () => {
    const ids = projects.map((project) => project.id);
    expect([...ids].sort()).toEqual([...Object.keys(projectBrands), ...Object.keys(listingMedia)].sort());
  });

  it("points every GitHub link at a repository", () => {
    for (const { kind, href } of projects.flatMap((project) => project.links)) {
      expect(href).toMatch(kind === "github" ? /^https:\/\/github\.com\/[\w-]+\/[\w-]+$/ : /^https:\/\//);
    }
  });

  it("points at media files that exist", () => {
    for (const { media } of projects) {
      const files = media.kind === "demo" ? media.clips.flatMap((clip) => [clip.video, clip.poster, clip.watch?.still, clip.watch?.demo]) : media.figures.map((figure) => figure.src);
      for (const file of files.filter((src) => src !== undefined)) {
        expect(existsSync(path.join(process.cwd(), "public", file)), file).toBe(true);
      }
    }
  });
});

describe("projectLinkLabel", () => {
  it("uses the kind label unless overridden", () => {
    expect(projectLinkLabel({ kind: "github", href: "https://github.com" })).toBe("GitHub");
    expect(projectLinkLabel({ kind: "github", href: "https://github.com", label: "Source" })).toBe("Source");
  });
});
