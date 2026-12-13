import type { MetadataRoute } from "next";
import { services } from "@/data/services";
import { site } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: [string, number][] = [
    ["/", 1],
    ["/services/", 0.9],
    ...services.map((s) => [`/services/${s.slug}/`, 0.8] as [string, number]),
    ["/projects/", 0.8],
    ["/about/", 0.6],
    ["/service-areas/", 0.7],
    ["/contact/", 0.8],
  ];
  return pages.map(([path, priority]) => ({ url: `${site.url}${path}`, lastModified: now, changeFrequency: "monthly", priority }));
}
