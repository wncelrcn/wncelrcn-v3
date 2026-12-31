import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { certifications, issuerLogos } from "@/lib/certifications";

describe("certifications", () => {
  it("lists the latest certification first", () => {
    const issued = certifications.map((certification) => certification.issued);
    for (const month of issued) expect(month).toMatch(/^20\d\d-(0[1-9]|1[0-2])$/);
    expect(issued).toEqual([...issued].sort().reverse());
  });

  it("keeps every issuer logo in the public folder", () => {
    for (const { src } of Object.values(issuerLogos)) {
      expect(existsSync(join(process.cwd(), "public", src)), src).toBe(true);
    }
  });

  it("uses unique ids", () => {
    const ids = certifications.map((certification) => certification.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("gives every certification its own link", () => {
    const hrefs = certifications.map((certification) => certification.href);
    for (const href of hrefs) expect(href).toMatch(/^(https:\/\/|\/certificates\/.+\.pdf$)/);
    expect(new Set(hrefs).size).toBe(hrefs.length);
  });

  it("keeps every hosted certificate in the public folder", () => {
    for (const { href } of certifications.filter(({ href }) => href.startsWith("/"))) {
      expect(existsSync(join(process.cwd(), "public", href)), href).toBe(true);
    }
  });
});
