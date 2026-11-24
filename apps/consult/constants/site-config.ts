import { SiteConfig } from "@workspace/types/site-config";

const baseSiteConfig = {
  name: "AD Consult",
  shortName: "AD Consult",
  description:
    "We offer comprehensive and professional consultation services to students and professionals who aspire to pursue higher education or career opportunities abroad.",
  url: process.env.NEXT_PUBLIC_DOMAIN_CONSULT ?? "http://localhost:3006",
  creator: "@techmandu",
  keywords: [
    "Best migration agent in Sydney",
    "AD Consult",
    "skilled work regional visa benefits",
    "ad consult",
    "consultancy",
    "college admissions",
    "education counselling",
    "migration counselling",
    "professional year",
    "pte/naati preparation",
    "health cover",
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
        url: `${process.env.NEXT_PUBLIC_DOMAIN_CONSULT ?? "http://localhost:3006"}/images/opengraph-image.png`,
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
    images: [`${process.env.NEXT_PUBLIC_DOMAIN_CONSULT ?? "http://localhost:3006"}/images/opengraph-image.png`],
    creator: baseSiteConfig.creator,
  },
};

export { siteConfig };
