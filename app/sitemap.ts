import type { MetadataRoute } from "next";
import { caseStudies, poles, publications, siteUrl } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/groupe", "/expertises", "/references", "/publications", "/carrieres", "/contact", "/mentions-legales"];
  return [
    ...pages.map((path) => ({ url: `${siteUrl}${path}` })),
    ...caseStudies.map((c) => ({ url: `${siteUrl}/references/${c.slug}` })),
    ...poles.map((p) => ({ url: `${siteUrl}/expertises/${p.slug}` })),
    ...publications.map((p) => ({ url: `${siteUrl}/publications/${p.slug}` })),
  ];
}
