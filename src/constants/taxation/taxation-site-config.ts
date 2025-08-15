import { SiteConfig } from "@/types/site-config";

const baseSiteConfig = {
  name: "AD Tax",
  shortName: "AD Tax",
  description:
    "We are a trusted tax-return agency dedicated to providing accurate, reliable, and personalized tax services for individuals and businesses.",
  url: process.env.NEXT_PUBLIC_APP_URL! + "/taxation",
  creator: "@techmandu",
  keywords: [
    "ad tax",
    "tax return",
    "file tax",
    "tax expert booking",
    "tax refund",
  ],
  icons: {
    icon: "/icons/favicon.ico",
    apple: "/icons/apple-touch-icon.png",
    shortcut: "/icons/shortcut-icon.png",
  },
};

const taxationSiteConfig: SiteConfig = {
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

export { taxationSiteConfig };
