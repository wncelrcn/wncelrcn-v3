export const revealView = { threshold: 0.15, rootMargin: "0px 0px -8% 0px" } as const;

export function observeOnce(el: Element, onVisible: () => void) {
  const observer = new IntersectionObserver((entries, obs) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      onVisible();
      obs.disconnect();
    }
  }, revealView);
  observer.observe(el);
  return () => observer.disconnect();
}

export function observeOnScreen(el: Element, onChange: (onScreen: boolean) => void) {
  const observer = new IntersectionObserver((entries) => onChange(entries[entries.length - 1].isIntersecting));
  observer.observe(el);
  return () => observer.disconnect();
}

const readable = 400;

export function alreadyRead(el: Element) {
  const [paint] = performance.getEntriesByName("first-contentful-paint");
  return paint !== undefined && performance.now() - paint.startTime > readable && el.getBoundingClientRect().top < window.innerHeight;
}
