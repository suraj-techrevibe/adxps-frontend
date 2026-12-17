import type { SiteConfig } from "@workspace/types/site-config";

export type CreateSiteConfigOptions = {
  name: string;
  shortName?: string;
  description: string;
  url: string;
  keywords: string[];
  creator?: string;
  ogImagePath?: string;
};

export function createSiteConfig({
  name,
  shortName = name,
  description,
  url,
  keywords,
  creator = "@techmandu",
  ogImagePath = "/images/opengraph-image.png",
}: CreateSiteConfigOptions): SiteConfig {
  const ogImageUrl = `${url}${ogImagePath}`;

  return {
    name,
    shortName,
    description,
    url,
    creator,
    keywords,
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/icons/favicon.ico" },
      ],
      shortcut: "/icons/shortcut-icon.png",
      apple: [
        {
          url: "/icons/apple-touch-icon.png",
          sizes: "180x180",
          type: "image/png",
        },
      ],
    },
    authors: [
      {
        name: "techmandu",
        url,
      },
    ],
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      title: name,
      description,
      siteName: shortName,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: url,
      title: name,
      description,
      images: [ogImageUrl],
      creator,
    },
  };
}

export function createSiteMetadata(
  siteConfig: SiteConfig,
  options?: {
    titleTemplate?: string;
    canonical?: string;
  }
) {
  return {
    title: options?.titleTemplate
      ? {
          default: siteConfig.name,
          template: options.titleTemplate,
        }
      : {
          default: siteConfig.name,
          template: `%s | ${siteConfig.name}`,
        },
    applicationName: siteConfig.name,
    appleWebApp: {
      title: siteConfig.name,
      statusBarStyle: "default" as const,
      capable: true,
    },
    description: siteConfig.description,
    keywords: siteConfig.keywords,
    authors: siteConfig.authors,
    creator: siteConfig.creator,
    metadataBase: new URL(siteConfig.url),
    ...(options?.canonical ? { alternates: { canonical: options.canonical } } : {}),
    openGraph: siteConfig.openGraph,
    twitter: siteConfig.twitter,
    icons: siteConfig.icons,
  };
}
