import { SiteConfig } from "@workspace/types/site-config";

const baseSiteConfig = {
  name: "AD Express Services",
  shortName: "ADXPS",
  description:
    "AD Express Services in Parramatta offers all-in-one business and migrant services in Australia. Visas, tax, travel, remittance and more under one roof.",
  url: process.env.NEXT_PUBLIC_DOMAIN_CORE ?? "http://localhost:3000",
  creator: "@techmandu",
  keywords: [
    "AD Express Services Parramatta",
    "business services Parramatta",
    "all-in-one migrant services Australia",
    "ad express services",
    "all-in-one agency",
    "trusted agency",
    "professional services",
  ],
  icons: {
    icon: "/icons/favicon.ico",
    apple: "/icons/apple-touch-icon.png",
    shortcut: "/icons/shortcut-icon.png",
  },
};

const siteConfig: SiteConfig = {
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
        url: `${baseSiteConfig.url}/images/opengraph-image.png`,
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
    images: [`${baseSiteConfig.url}/images/opengraph-image.png`],
    creator: baseSiteConfig.creator,
  },
};

export { siteConfig };
