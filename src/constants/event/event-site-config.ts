import { SiteConfig } from "@/types/site-config";

const baseSiteConfig = {
  name: "AD Events",
  shortName: "AD Events",
  description:
    "We are a trusted agency providing secure and efficient ticket booking for concerts, sports, and events.",
  url: process.env.NEXT_PUBLIC_APP_URL! + "/events",
  creator: "@techmandu",
  keywords: ["ad events", "event ticket booking"],
  icons: {
    icon: "/icons/favicon.ico",
    apple: "/icons/apple-touch-icon.png",
    shortcut: "/icons/shortcut-icon.png",
  },
};

const eventSiteConfig: SiteConfig = {
  ...baseSiteConfig,
  authors: [
    {
      name: "techmandu",
      url: baseSiteConfig.url,
    },
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: baseSiteConfig.url,
    title: baseSiteConfig.name,
    description: baseSiteConfig.description,
    siteName: baseSiteConfig.shortName,
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_APP_URL!}/images/opengraph-image.png`,
        width: 1200,
        height: 630,
        alt: baseSiteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: baseSiteConfig.url,
    title: baseSiteConfig.name,
    description: baseSiteConfig.description,
    images: [`${process.env.NEXT_PUBLIC_APP_URL!}/images/opengraph-image.png`],
    creator: baseSiteConfig.creator,
  },
};

export { eventSiteConfig };
