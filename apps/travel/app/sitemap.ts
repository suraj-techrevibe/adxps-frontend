import type { MetadataRoute } from "next";

import travelPackages from "@/data/travel-packages.json";

import { siteConfig } from "@/constants/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const packageSitemaps: MetadataRoute.Sitemap = travelPackages.map((item) => ({
    url: `${siteConfig.url}/packages/${item.slug}`,
    lastModified: new Date("2025-08-03"),
    changeFrequency: "yearly",
    priority: 0.7,
  }));

  return [
    {
      url: siteConfig.url,
      lastModified: new Date("2025-07-01"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/book-flight`,
      lastModified: new Date("2025-07-04"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/book-package`,
      lastModified: new Date("2025-07-07"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/contact`,
      lastModified: new Date("2025-07-10"),
      changeFrequency: "yearly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/packages`,
      lastModified: new Date("2025-07-15"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...packageSitemaps,
    {
      url: `${siteConfig.url}/privacy-policy`,
      lastModified: new Date("2025-06-25"),
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${siteConfig.url}/terms-of-service`,
      lastModified: new Date("2025-06-25"),
      changeFrequency: "yearly",
      priority: 0.6,
    },
  ];
}
