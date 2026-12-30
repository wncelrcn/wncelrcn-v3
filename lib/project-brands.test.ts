import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { projectBrands, type ProjectBrand } from "@/lib/project-brands";

const brands: [string, ProjectBrand][] = Object.entries(projectBrands);

describe("projectBrands", () => {
  it.each(brands)("has every cover file for %s", (_, brand) => {
    const files = [brand.logo?.src, brand.name.src, brand.puppet?.body.src, ...(brand.puppet?.parts.map((part) => part.src) ?? []), ...brand.screens, brand.demo, brand.watch?.still, brand.watch?.demo];
    for (const file of files.filter((src) => src !== undefined)) {
      expect(existsSync(path.join(process.cwd(), "public", file)), file).toBe(true);
    }
  });

  it.each(brands)("shows three different screens for %s", (_, brand) => {
    expect(new Set(brand.screens).size).toBe(3);
  });
});
