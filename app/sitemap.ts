import { PROFILE } from "@/content/profile";
import { ALL_CASE_STUDIES } from "@/content/projects";
import type { MetadataRoute } from "next";

const LAST_MODIFIED = new Date("2026-12-23T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = PROFILE.portfolioUrls.primary;

  const coreRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1
    },
    {
      url: `${baseUrl}/work`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.9
    },
    {
      url: `${baseUrl}/experience`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.85
    },
    {
      url: `${baseUrl}/about`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.85
    },
    {
      url: `${baseUrl}/journal`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.75
    }
  ];

  const projectRoutes: MetadataRoute.Sitemap = ALL_CASE_STUDIES.map(
    (project) => ({
      url: `${baseUrl}/work/${project.slug}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.85
    })
  );

  return [...coreRoutes, ...projectRoutes];
}
