import { SiteConfig } from "@workspace/types/site-config";

const baseSiteConfig = {
  name: "AD Travel",
  shortName: "AD Travel",
  description:
    "We are a travel agency dedicated to providing seamless booking services and personalized travel experiences tailored to your needs and destinations.",
  url: process.env.NEXT_PUBLIC_DOMAIN_TRAVEL ?? "http://localhost:3005",
  creator: "@techmandu",
  keywords: [
    "Nepal tour packages Australia",
    "Nepal tour packages from Sydney",
    "Everest Base Camp trek package Australia",
    "travel agency for Nepalese in Sydney",
    "ad travel",
    "travel flight booking",
    "travel package booking",
    "visa assitance",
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
