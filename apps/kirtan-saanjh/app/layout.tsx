import type { Metadata } from "next";
import { IBM_Plex_Mono, Open_Sans, Outfit } from "next/font/google";

import "@workspace/ui/styles/globals.css";

import { siteConfig } from "@/constants/site-config";

import { Toaster } from "@workspace/ui/components/sonner";
import { PublicAiChatbot } from "@workspace/ui/components/public-ai-chatbot";
import { ThemeProvider } from "@workspace/ui/components/theme-provider";
import { StoreProvider } from "@workspace/store/providers";
import KirtanFooter from "@/components/kirtan-saanjh/footer";
import KirtanHeader from "@/components/kirtan-saanjh/header";

// The header/footer load content through RTK Query at runtime. Keep these
// API-backed pages out of static generation so builds do not depend on the
// backend being available.
export const dynamic = "force-dynamic";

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

export function generateMetadata(): Metadata {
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
    icons: siteConfig.icons,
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
        <StoreProvider appName="event">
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
            <PublicAiChatbot appName="Kirtan Saanjh" />
            <Toaster />
          </ThemeProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
