import type { Metadata } from "next";
import { Open_Sans, Outfit, IBM_Plex_Mono } from "next/font/google";
import Script from "next/script";

import "@workspace/ui/styles/globals.css";

import { siteConfig } from "@/constants/site-config";

import { Toaster } from "@workspace/ui/components/sonner";
import { PublicAiChatbot } from "@workspace/ui/components/public-ai-chatbot";
import { StoreProvider } from "@/components/provider/store-provider";
import { ThemeProvider } from "@workspace/ui/components/theme-provider";
import { ProfileProvider } from "@/components/provider/profile-provider";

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

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  applicationName: siteConfig.name,
  appleWebApp: {
    title: siteConfig.name,
    statusBarStyle: "default",
    capable: true,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: siteConfig.authors,
  creator: siteConfig.creator,
  metadataBase: new URL(siteConfig.url),
  openGraph: siteConfig.openGraph,
  twitter: siteConfig.twitter,
  icons: siteConfig.icons,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <Script
          src="https://emrld.ltd/NDUwMzIw.js?t=450320"
          strategy="afterInteractive"
        />
      </head>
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
            <ProfileProvider>{children}</ProfileProvider>
            <PublicAiChatbot appName="Core" />
            <Toaster />
          </ThemeProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
