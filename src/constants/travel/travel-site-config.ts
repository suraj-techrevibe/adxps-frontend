import { SiteConfig } from "@/types/site-config";

const baseSiteConfig = {
  name: "AD Travel",
  shortName: "AD Travel",
  description:
    "We are a travel agency dedicated to providing seamless booking services and personalized travel experiences tailored to your needs and destinations.",
  url: process.env.NEXT_PUBLIC_APP_URL! + "/travel",
  creator: "@techmandu",
  keywords: [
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

const travelSiteConfig: SiteConfig = {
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

export { travelSiteConfig };
