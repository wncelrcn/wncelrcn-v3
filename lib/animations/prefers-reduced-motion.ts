export function prefersReducedMotion(matchMedia = window.matchMedia): boolean {
  return matchMedia("(prefers-reduced-motion: reduce)").matches;
}
