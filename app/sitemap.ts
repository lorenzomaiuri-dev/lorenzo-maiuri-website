import type { MetadataRoute } from "next";
import { projects } from "@/lib/data/projects";

const SITE_URL = "https://lorenzomaiuri.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const caseStudies = projects.filter((p) => p.hasCaseStudy);

  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/work`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...caseStudies.map((p) => ({
      url: `${SITE_URL}/work/${p.slug}`,
      lastModified: new Date(`${p.year.slice(0, 4)}-01-01`),
      changeFrequency: "yearly" as const,
      priority: p.featured ? 0.8 : 0.5,
    })),
    {
      url: `${SITE_URL}/chat`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/terminal`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.6,
    },
  ];
}
