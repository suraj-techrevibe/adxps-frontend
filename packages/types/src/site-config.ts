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

type IconDescriptor = {
  url: string | URL;
  sizes?: string | undefined;
  type?: string | undefined;
  rel?: string | undefined;
};

type IconURL = string | URL;

type IconsConfig = {
  icon: IconURL | Array<IconURL | IconDescriptor>;
  apple?: IconURL | Array<IconURL | IconDescriptor> | undefined;
  shortcut?: IconURL | Array<IconURL | IconDescriptor> | undefined;
  other?: Array<IconDescriptor> | undefined;
};

type SiteConfig = {
  name: string;
  shortName: string;
  description: string;
  url: string;
  keywords: string[];
  authors: AuthorsConfig[];
  creator: string;
  icons: IconsConfig;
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
