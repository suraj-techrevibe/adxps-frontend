import type { MetadataRoute } from "next";

import { siteConfig } from "@/constants/site-config";
import travelPackages from "@/data/travel-packages.json";
import { consultVisas } from "@/constants/consult/consult-visas";
import { consultServices } from "@/constants/consult/consult-services";

export default function sitemap(): MetadataRoute.Sitemap {
  const travelPackageSitemaps: MetadataRoute.Sitemap = travelPackages.map(
    (item) => ({
      url: `${siteConfig.url}/travel/packages/${item.slug}`,
      lastModified: new Date("2025-08-03"),
      changeFrequency: "yearly",
      priority: 0.7,
    })
  );

  const consultServiceSitemaps: MetadataRoute.Sitemap = consultServices.map(
    (item) => ({
      url: siteConfig.url + item.href,
      lastModified: new Date("2025-07-26"),
      changeFrequency: "yearly",
      priority: 0.7,
    })
  );
  const consultVisaSitemaps: MetadataRoute.Sitemap = consultVisas.map(
    (item) => ({
      url: siteConfig.url + item.href,
      lastModified: new Date("2025-07-27"),
      changeFrequency: "yearly",
      priority: 0.7,
    })
  );

  return [
    {
      url: `${siteConfig.url}`,
      lastModified: new Date("2025-06-02"),
      changeFrequency: "monthly",
      priority: 1,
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

    {
      url: `${siteConfig.url}/taxation`,
      lastModified: new Date("2025-06-10"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/taxation/book-expert`,
      lastModified: new Date("2025-06-15"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/taxation/file-tax`,
      lastModified: new Date("2025-06-20"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/taxation/pricing`,
      lastModified: new Date("2025-06-23"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteConfig.url}/taxation/privacy-policy`,
      lastModified: new Date("2025-06-25"),
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${siteConfig.url}/taxation/terms-of-service`,
      lastModified: new Date("2025-06-25"),
      changeFrequency: "yearly",
      priority: 0.6,
    },

    {
      url: `${siteConfig.url}/travel`,
      lastModified: new Date("2025-07-01"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/travel/book-flight`,
      lastModified: new Date("2025-07-04"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/travel/book-package`,
      lastModified: new Date("2025-07-07"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/travel/contact`,
      lastModified: new Date("2025-07-10"),
      changeFrequency: "yearly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/travel/packages`,
      lastModified: new Date("2025-07-15"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...travelPackageSitemaps,
    {
      url: `${siteConfig.url}/travel/privacy-policy`,
      lastModified: new Date("2025-07-17"),
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${siteConfig.url}/travel/terms-of-service`,
      lastModified: new Date("2025-07-18"),
      changeFrequency: "yearly",
      priority: 0.6,
    },

    {
      url: `${siteConfig.url}/consult`,
      lastModified: new Date("2025-07-20"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/consult/book-appointment`,
      lastModified: new Date("2025-07-22"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/consult/book-instructor`,
      lastModified: new Date("2025-07-24"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...consultServiceSitemaps,
    ...consultVisaSitemaps,
    {
      url: `${siteConfig.url}/consult/privacy-policy`,
      lastModified: new Date("2025-07-29"),
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${siteConfig.url}/consult/terms-of-service`,
      lastModified: new Date("2025-07-30"),
      changeFrequency: "yearly",
      priority: 0.6,
    },

    {
      url: `${siteConfig.url}/login`,
      lastModified: new Date("2025-08-07"),
      changeFrequency: "yearly",
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/signup`,
      lastModified: new Date("2025-08-07"),
      changeFrequency: "yearly",
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/verify-account`,
      lastModified: new Date("2025-08-07"),
      changeFrequency: "yearly",
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/forgot-password`,
      lastModified: new Date("2025-08-07"),
      changeFrequency: "yearly",
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/reset-password`,
      lastModified: new Date("2025-08-07"),
      changeFrequency: "yearly",
      priority: 0.9,
    },
  ];
}
