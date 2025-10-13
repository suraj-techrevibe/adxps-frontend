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

export type { SiteConfig };
