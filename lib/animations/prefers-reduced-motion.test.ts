import { describe, it, expect } from "vitest";
import { prefersReducedMotion } from "@/lib/animations/prefers-reduced-motion";

const fakeMatchMedia = (reduced: boolean) => (query: string) =>
  ({ matches: reduced && query === "(prefers-reduced-motion: reduce)" }) as MediaQueryList;

describe("prefersReducedMotion", () => {
  it("returns true when the user requests reduced motion", () => {
    expect(prefersReducedMotion(fakeMatchMedia(true))).toBe(true);
  });

  it("returns false when reduced motion is not requested", () => {
    expect(prefersReducedMotion(fakeMatchMedia(false))).toBe(false);
  });
});
