type AuthorsConfig = {
  name: string;
  url: string;
};

type ImageDescriptor = {
  url: string | URL;
  alt?: string | undefined;
  width?: string | number | undefined;
  height?: string | number | undefined;
};

type SiteConfig = {
  name: string;
  shortName: string;
  description: string;
  url: string;
  keywords: string[];
  authors: AuthorsConfig[];
  creator: string;
  icons: {
    icon: string;
    apple: string;
    shortcut: string;
  };
  openGraph: {
    type: string;
    locale: string;
    url: string;
    title: string;
    description: string;
    siteName: string;
    images: Array<ImageDescriptor>;
  };
  twitter: {
    card: string;
    site: string;
    title: string;
    description: string;
    images: Array<string>;
    creator: string;
  };
};

const baseSiteConfig = {
  name: "AD Express Services",
  shortName: "ADXPS",
  description:
    "We provide smart, reliable solutions tailored to your life and business. Discover convenience, trust, and excellence with our all-in-one agency.",
  url: process.env.NEXT_PUBLIC_DOMAIN_CORE!,
  creator: "@techmandu",
  keywords: [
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
