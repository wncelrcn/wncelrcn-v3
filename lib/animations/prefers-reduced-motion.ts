export function prefersReducedMotion(
  matchMedia: typeof window.matchMedia | undefined = typeof window !== "undefined"
    ? window.matchMedia
    : undefined,
): boolean {
  if (!matchMedia) return false;
  return matchMedia("(prefers-reduced-motion: reduce)").matches;
}
