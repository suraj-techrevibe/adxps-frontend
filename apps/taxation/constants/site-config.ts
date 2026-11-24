import { SiteConfig } from "@workspace/types/site-config";

const baseSiteConfig = {
  name: "AD Tax",
  shortName: "AD Tax",
  description:
    "We are a trusted tax-return agency dedicated to providing accurate, reliable, and personalized tax services for individuals and businesses.",
  url: process.env.NEXT_PUBLIC_DOMAIN_TAX ?? "http://localhost:3004",
  creator: "@techmandu",
  keywords: [
    "TFN tax return online Sydney",
    "Best home loan broker Sydney",
    "tax agent Sydney",
    "tax accountant for small business",
    "tax return for students",
    "ad tax",
    "tax return",
    "file tax",
    "tax expert booking",
    "tax refund",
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
