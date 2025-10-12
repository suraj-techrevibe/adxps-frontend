import type { MetadataRoute } from "next";

import { homeSiteConfig } from "@/constants/home/home-site-config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: homeSiteConfig.name,
    short_name: homeSiteConfig.shortName,
    description: homeSiteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#ffffff",
    icons: [
      {
        src: "/icons/web-app-manifest-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icons/web-app-manifest-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
