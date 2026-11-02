import { SiteConfig } from "@workspace/types/site-config";

const baseSiteConfig = {
  name: "Kirtan Saanjh",
  shortName: "Kirtan Saanjh",
  description:
    "Join us for an evening of devotion, music, and community at Kirtan Saanjh.",
  url: process.env.NEXT_PUBLIC_DOMAIN_KIRTAN ?? "http://localhost:3008",
  creator: "@techmandu",
  keywords: ["kirtan", "saanjh", "community", "devotion", "music"],
  icons: {
    icon: "/icons/favicon.ico",
    apple: "/icons/apple-touch-icon.png",
    shortcut: "/icons/shortcut-icon.png",
  },
};

const siteConfig: SiteConfig = {
  ...baseSiteConfig,
  authors: [{ name: "techmandu", url: baseSiteConfig.url }],
  openGraph: {
    type: "website", locale: "en_US", url: baseSiteConfig.url,
    title: baseSiteConfig.name, description: baseSiteConfig.description,
    siteName: baseSiteConfig.shortName,
    images: [{ url: `${baseSiteConfig.url}/images/opengraph-image.png`, width: 1200, height: 630, alt: baseSiteConfig.name }],
  },
  twitter: {
    card: "summary_large_image", site: baseSiteConfig.url,
    title: baseSiteConfig.name, description: baseSiteConfig.description,
    images: [`${baseSiteConfig.url}/images/opengraph-image.png`], creator: baseSiteConfig.creator,
  },
};

export { siteConfig };
