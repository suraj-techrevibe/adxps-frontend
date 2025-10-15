import type { MetadataRoute } from "next";

import { siteConfig } from "@/constants/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteConfig.url}/login`,
      lastModified: new Date("2025-08-07"),
      changeFrequency: "yearly",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/signup`,
      lastModified: new Date("2025-08-07"),
      changeFrequency: "yearly",
      priority: 1,
    },
    // {
    //   url: `${siteConfig.url}/verify-account`,
    //   lastModified: new Date("2025-08-07"),
    //   changeFrequency: "yearly",
    //   priority: 0.9,
    // },
    {
      url: `${siteConfig.url}/forgot-password`,
      lastModified: new Date("2025-08-07"),
      changeFrequency: "yearly",
      priority: 0.9,
    },
    // {
    //   url: `${siteConfig.url}/reset-password`,
    //   lastModified: new Date("2025-08-07"),
    //   changeFrequency: "yearly",
    //   priority: 0.9,
    // },
  ];
}
