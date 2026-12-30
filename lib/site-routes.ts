export interface SiteRoute {
  label: string;
  slug: string;
  title: string;
  description: string;
  metaDescription: string;
}

export const siteRoutes: SiteRoute[] = [
  {
    label: "Projects",
    slug: "projects",
    title: "Projects",
    description: "Software projects, from highlights to the rest of the work.",
    metaDescription: "A closer look at what Wince Larcen Rivano has built.",
  },
  {
    label: "Certifications",
    slug: "certifications",
    title: "Certifications",
    description: "Credentials earned along the way.",
    metaDescription: "Professional certifications earned by Wince Larcen Rivano.",
  },
  {
    label: "Awards",
    slug: "awards",
    title: "Awards",
    description: "Hackathons and competitions, and what we built to get there.",
    metaDescription: "Awards and honors earned by Wince Larcen Rivano.",
  },
];

export const navLinks = siteRoutes.map(({ label, slug }) => ({
  label,
  href: `/${slug}`,
}));

export function getSiteRoute(slug: string): SiteRoute | undefined {
  return siteRoutes.find((route) => route.slug === slug);
}

const dedicatedSlugs = new Set(["projects", "certifications", "awards"]);

export function getSlugPageParams() {
  return siteRoutes
    .filter((route) => !dedicatedSlugs.has(route.slug))
    .map(({ slug }) => ({ slug }));
}
