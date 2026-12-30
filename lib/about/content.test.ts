import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { aboutMe, companyById, education, workExperience } from "@/lib/about/content";

describe("Work Experience", () => {
  it("lists current companies before past ones", () => {
    const current = workExperience.map((company) => company.current ?? false);
    expect(current).toEqual([...current].sort((a, b) => Number(b) - Number(a)));
  });

  it("marks a company as current exactly when its dates run to the present", () => {
    for (const company of workExperience) {
      expect(company.dates.endsWith("Present")).toBe(company.current ?? false);
    }
  });
});

describe("About Me", () => {
  it("resolves every mention to a Company", () => {
    const mentions = aboutMe.flat().filter((run) => run.kind === "company");
    expect(mentions.length).toBeGreaterThan(0);
    for (const { id } of mentions) expect(() => companyById(id)).not.toThrow();
  });
});

describe("companies and institutions", () => {
  const entries = [...workExperience, ...education];

  it("have unique ids", () => {
    const ids = entries.map((entry) => entry.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("have a logo in the public folder", () => {
    for (const { logo } of entries) expect(existsSync(join(process.cwd(), "public", logo)), logo).toBe(true);
  });
});
