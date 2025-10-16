import type { MetadataRoute } from "next";

import { siteConfig } from "@/constants/site-config";
import { visas } from "@/constants/visas";
import { services } from "@/constants/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const serviceSitemaps: MetadataRoute.Sitemap = services.map((item) => ({
    url: siteConfig.url + item.href,
    lastModified: new Date("2025-07-26"),
    changeFrequency: "yearly",
    priority: 0.7,
  }));

  const visaSitemaps: MetadataRoute.Sitemap = visas.map((item) => ({
    url: siteConfig.url + item.href,
    lastModified: new Date("2025-07-27"),
    changeFrequency: "yearly",
    priority: 0.7,
  }));

  return [
    {
      url: siteConfig.url,
      lastModified: new Date("2025-07-20"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/book-appointment`,
      lastModified: new Date("2025-07-22"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/book-instructor`,
      lastModified: new Date("2025-07-24"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...serviceSitemaps,
    ...visaSitemaps,
    {
      url: `${siteConfig.url}/privacy-policy`,
      lastModified: new Date("2025-07-29"),
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${siteConfig.url}/terms-of-service`,
      lastModified: new Date("2025-07-30"),
      changeFrequency: "yearly",
      priority: 0.6,
    },
  ];
}
