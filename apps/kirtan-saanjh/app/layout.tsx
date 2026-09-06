import type { Metadata } from "next";
import { IBM_Plex_Mono, Open_Sans, Outfit } from "next/font/google";

import "@workspace/ui/styles/globals.css";

import { siteConfig } from "@/constants/site-config";

import { Toaster } from "@workspace/ui/components/sonner";
import { ThemeProvider } from "@workspace/ui/components/theme-provider";
import { StoreProvider } from "@/components/provider/store-provider";
import KirtanFooter from "@/components/kirtan-saanjh/footer";
import KirtanHeader from "@/components/kirtan-saanjh/header";

const fontSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const fontDisplay = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
});

const fontMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: "400",
});

async function getFavicon(): Promise<string | undefined> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_DOMAIN_API}/kirtan-saanjh/sections/header`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return undefined;
    const json = await res.json();
    return json?.data?.favicon as string | undefined;
  } catch {
    return undefined;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const favicon = await getFavicon();
  return {
    title: siteConfig.name,
    description: siteConfig.description,
    keywords: siteConfig.keywords,
    authors: siteConfig.authors,
    creator: siteConfig.creator,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: "/",
    },
    openGraph: siteConfig.openGraph,
    twitter: siteConfig.twitter,
    icons: favicon ? { ...siteConfig.icons, icon: favicon } : siteConfig.icons,
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${fontSans.variable} ${fontDisplay.variable} ${fontMono.variable} font-sans antialiased`}
      >
        <StoreProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem={false}
            disableTransitionOnChange
          >
            <div className="bg-[#0D1F3C] min-h-screen">
              <KirtanHeader />
              {children}
              <KirtanFooter />
            </div>
            <Toaster />
          </ThemeProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
