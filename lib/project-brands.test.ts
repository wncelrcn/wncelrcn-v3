import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { projectBrands, type ProjectBrand } from "@/lib/project-brands";
import { featuredProjects } from "@/lib/projects";

const brands: [string, ProjectBrand][] = Object.entries(projectBrands);

describe("projectBrands", () => {
  it.each(brands)("has every cover file for %s", (_, brand) => {
    const files = [brand.logo.src, brand.name.src, brand.mascot?.src, brand.puppet?.body.src, ...(brand.puppet?.parts.map((part) => part.src) ?? []), ...brand.screens, brand.demo, brand.watch?.still, brand.watch?.demo];
    for (const file of files.filter((src) => src !== undefined)) {
      expect(existsSync(path.join(process.cwd(), "public", file)), file).toBe(true);
    }
  });

  it("puts each app in the device it runs on", () => {
    expect(Object.fromEntries(brands.map(([id, brand]) => [id, brand.device]))).toEqual({
      airphabets: "android",
      kusho: "android",
      tala: "iphone",
      rippl: "iphone",
      sanka: "iphone",
      mindmap: "macbook",
    });
  });

  it.each(brands)("shows three different screens for %s", (_, brand) => {
    expect(new Set(brand.screens).size).toBe(3);
  });

  it("shows a mascot for the apps that have one", () => {
    const withMascot = featuredProjects.filter((project) => project.brand.puppet).map((project) => project.title);
    expect(withMascot).toEqual(["Airphabets", "Kusho'", "SanKa"]);
  });
});
