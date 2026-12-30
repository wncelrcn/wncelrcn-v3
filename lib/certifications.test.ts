import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  certificationCta,
  certifications,
  issuerLogos,
  VIEW_CERTIFICATION_LABEL,
} from "@/lib/certifications";

describe("certifications", () => {
  it("lists the thirteen approved certifications", () => {
    expect(certifications).toHaveLength(13);
  });

  it("lists the latest certification first", () => {
    const issued = certifications.map((certification) => certification.issued);
    for (const month of issued) expect(month).toMatch(/^20\d\d-(0[1-9]|1[0-2])$/);
    expect(issued).toEqual([...issued].sort().reverse());
  });

  it("keeps every issuer logo in the public folder", () => {
    for (const { src } of Object.values(issuerLogos)) {
      expect(existsSync(join(process.cwd(), "public", src))).toBe(true);
    }
  });

  it("uses unique ids", () => {
    const ids = certifications.map((certification) => certification.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("gives every certification a title, issuer, and certification link", () => {
    for (const certification of certifications) {
      expect(certification.title.length).toBeGreaterThan(0);
      expect(certification.issuer.length).toBeGreaterThan(0);
      expect(certification.href).toMatch(/^(https:\/\/|\/certificates\/.+\.pdf$)/);
      expect(certification.href).not.toContain("example.com");
    }
    const hrefs = certifications.map((certification) => certification.href);
    expect(new Set(hrefs).size).toBe(hrefs.length);
  });

  it("keeps every hosted certificate in the public folder", () => {
    for (const { href } of certifications.filter(({ href }) => href.startsWith("/"))) {
      expect(existsSync(join(process.cwd(), "public", href))).toBe(true);
    }
  });

  it("does not share record objects", () => {
    const [first, second] = certifications;
    expect(first).not.toBe(second);
  });
});

describe("certificationCta", () => {
  it("uses View Certification unless overridden", () => {
    expect(certificationCta(certifications[0])).toBe(VIEW_CERTIFICATION_LABEL);
    expect(
      certificationCta({
        ...certifications[0],
        cta: "See credential",
      }),
    ).toBe("See credential");
  });
});
