import { SiteConfig } from "@workspace/types/site-config";

const baseSiteConfig = {
  name: "AD Express Services Account",
  shortName: "AD Express Services Account",
  description:
    "Manage your AD Express Services account with ease. Access your dashboard, track services, and stay connected with your all-in-one agency.",
  url: process.env.NEXT_PUBLIC_DOMAIN_ACCOUNT ?? "http://localhost:3002",
  creator: "@techmandu",
  keywords: [
    "ad express accounts",
    "adxps account",
    "customer dashboard",
    "account management",
    "ad express services",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icons/favicon.ico" },
    ],
    shortcut: "/icons/shortcut-icon.png",
    apple: [
      { url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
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
