import type { MetadataRoute } from "next";

import { siteConfig } from "@/constants/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      lastModified: new Date("2025-09-07"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/search`,
      lastModified: new Date("2025-09-10"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    // {
    //   url: `${siteConfig.url}/privacy-policy`,
    //   lastModified: new Date("2025-09-17"),
    //   changeFrequency: "yearly",
    //   priority: 0.6,
    // },
    // {
    //   url: `${siteConfig.url}/terms-of-service`,
    //   lastModified: new Date("2025-09-17"),
    //   changeFrequency: "yearly",
    //   priority: 0.6,
    // },
  ];
}
