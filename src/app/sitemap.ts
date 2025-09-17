import type { MetadataRoute } from "next";

import travelPackages from "@/data/travel-packages.json";
import { consultVisas } from "@/constants/consult/consult-visas";
import { homeSiteConfig } from "@/constants/home/home-site-config";
import { consultServices } from "@/constants/consult/consult-services";

export default function sitemap(): MetadataRoute.Sitemap {
  const travelPackageSitemaps: MetadataRoute.Sitemap = travelPackages.map(
    (item) => ({
      url: `${homeSiteConfig.url}/travel/packages/${item.slug}`,
      lastModified: new Date("2025-08-03"),
      changeFrequency: "yearly",
      priority: 0.7,
    })
  );

  const consultServiceSitemaps: MetadataRoute.Sitemap = consultServices.map(
    (item) => ({
      url: homeSiteConfig.url + item.href,
      lastModified: new Date("2025-07-26"),
      changeFrequency: "yearly",
      priority: 0.7,
    })
  );
  const consultVisaSitemaps: MetadataRoute.Sitemap = consultVisas.map(
    (item) => ({
      url: homeSiteConfig.url + item.href,
      lastModified: new Date("2025-07-27"),
      changeFrequency: "yearly",
      priority: 0.7,
    })
  );

  return [
    {
      url: `${homeSiteConfig.url}`,
      lastModified: new Date("2025-06-02"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${homeSiteConfig.url}/privacy-policy`,
      lastModified: new Date("2025-06-03"),
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${homeSiteConfig.url}/terms-of-service`,
      lastModified: new Date("2025-06-05"),
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${homeSiteConfig.url}/behind-the-scenes`,
      lastModified: new Date("2025-08-19"),
      changeFrequency: "monthly",
      priority: 0.7,
    },

    {
      url: `${homeSiteConfig.url}/taxation`,
      lastModified: new Date("2025-06-10"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${homeSiteConfig.url}/taxation/book-expert`,
      lastModified: new Date("2025-06-15"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${homeSiteConfig.url}/taxation/file-tax`,
      lastModified: new Date("2025-06-20"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${homeSiteConfig.url}/taxation/pricing`,
      lastModified: new Date("2025-06-23"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${homeSiteConfig.url}/taxation/privacy-policy`,
      lastModified: new Date("2025-06-25"),
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${homeSiteConfig.url}/taxation/terms-of-service`,
      lastModified: new Date("2025-06-25"),
      changeFrequency: "yearly",
      priority: 0.6,
    },

    {
      url: `${homeSiteConfig.url}/travel`,
      lastModified: new Date("2025-07-01"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${homeSiteConfig.url}/travel/book-flight`,
      lastModified: new Date("2025-07-04"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${homeSiteConfig.url}/travel/book-package`,
      lastModified: new Date("2025-07-07"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${homeSiteConfig.url}/travel/contact`,
      lastModified: new Date("2025-07-10"),
      changeFrequency: "yearly",
      priority: 0.8,
    },
    {
      url: `${homeSiteConfig.url}/travel/packages`,
      lastModified: new Date("2025-07-15"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...travelPackageSitemaps,
    {
      url: `${homeSiteConfig.url}/travel/privacy-policy`,
      lastModified: new Date("2025-07-17"),
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${homeSiteConfig.url}/travel/terms-of-service`,
      lastModified: new Date("2025-07-18"),
      changeFrequency: "yearly",
      priority: 0.6,
    },

    {
      url: `${homeSiteConfig.url}/consult`,
      lastModified: new Date("2025-07-20"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${homeSiteConfig.url}/consult/book-appointment`,
      lastModified: new Date("2025-07-22"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${homeSiteConfig.url}/consult/book-instructor`,
      lastModified: new Date("2025-07-24"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...consultServiceSitemaps,
    ...consultVisaSitemaps,
    {
      url: `${homeSiteConfig.url}/consult/privacy-policy`,
      lastModified: new Date("2025-07-29"),
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${homeSiteConfig.url}/consult/terms-of-service`,
      lastModified: new Date("2025-07-30"),
      changeFrequency: "yearly",
      priority: 0.6,
    },

    {
      url: `${homeSiteConfig.url}/login`,
      lastModified: new Date("2025-08-07"),
      changeFrequency: "yearly",
      priority: 0.9,
    },
    {
      url: `${homeSiteConfig.url}/signup`,
      lastModified: new Date("2025-08-07"),
      changeFrequency: "yearly",
      priority: 0.9,
    },
    {
      url: `${homeSiteConfig.url}/verify-account`,
      lastModified: new Date("2025-08-07"),
      changeFrequency: "yearly",
      priority: 0.9,
    },
    {
      url: `${homeSiteConfig.url}/forgot-password`,
      lastModified: new Date("2025-08-07"),
      changeFrequency: "yearly",
      priority: 0.9,
    },
    {
      url: `${homeSiteConfig.url}/reset-password`,
      lastModified: new Date("2025-08-07"),
      changeFrequency: "yearly",
      priority: 0.9,
    },

    {
      url: `${homeSiteConfig.url}/events`,
      lastModified: new Date("2025-09-07"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${homeSiteConfig.url}/events/search`,
      lastModified: new Date("2025-09-10"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${homeSiteConfig.url}/events/checkout/success`,
      lastModified: new Date("2025-09-12"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${homeSiteConfig.url}/events/checkout/cancel`,
      lastModified: new Date("2025-09-12"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${homeSiteConfig.url}/events/privacy-policy`,
      lastModified: new Date("2025-09-17"),
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${homeSiteConfig.url}/events/terms-of-service`,
      lastModified: new Date("2025-09-17"),
      changeFrequency: "yearly",
      priority: 0.6,
    },
  ];
}
