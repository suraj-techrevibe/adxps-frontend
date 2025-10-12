import { homeSiteConfig } from "@/constants/home/home-site-config";
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/profile", "/admin/"],
    },
    sitemap: `${homeSiteConfig.url}/sitemap.xml`,
  };
}
