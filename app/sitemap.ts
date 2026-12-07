import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";
import { courses } from "@/lib/courses";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const pages: [string, number][] = [
    ["", 1],
    ["/courses", 0.9],
    ["/contact", 0.9],
    ["/about", 0.8],
    ["/results", 0.7],
    ["/scholarships", 0.7],
    ["/faculty", 0.6],
    ["/gallery", 0.6],
    ["/privacy-policy", 0.2],
    ["/terms", 0.2],
  ];
  return [
    ...pages.map(([p, priority]) => ({ url: `${base}${p}`, changeFrequency: "monthly" as const, priority })),
    ...courses.map((c) => ({ url: `${base}/courses/${c.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
