import type { MetadataRoute } from "next";

import { siteConfig } from "@/constants/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteConfig.url}`,
      lastModified: new Date("2025-06-02"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/behind-the-scenes`,
      lastModified: new Date("2025-08-19"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/privacy-policy`,
      lastModified: new Date("2025-06-03"),
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${siteConfig.url}/terms-of-service`,
      lastModified: new Date("2025-06-05"),
      changeFrequency: "yearly",
      priority: 0.6,
    },
  ];
}
