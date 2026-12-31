import type { MetadataRoute } from "next";
import { navLinks, siteUrl } from "@/lib/site-routes";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...navLinks.map((link) => link.href)].map((path) => ({ url: new URL(path, siteUrl).href }));
}
