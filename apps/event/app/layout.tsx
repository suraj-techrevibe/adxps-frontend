import type { Metadata } from "next";
import { IBM_Plex_Mono, Open_Sans, Outfit, Source_Serif_4 } from "next/font/google";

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
  preload: false,
});

const fontMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: "400",
  preload: false,
});

const fontSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-serif",
  preload: false,
});

export const metadata: Metadata = {
  title: siteConfig.name,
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
      <body
        className={`${fontSans.variable} ${fontDisplay.variable} ${fontMono.variable} ${fontSerif.variable} font-sans antialiased `}
      >
        <StoreProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem={false}
            disableTransitionOnChange
          >
            <ProfileProvider>{children}</ProfileProvider>
            <PublicAiChatbot appName="Events" />
            <Toaster />
          </ThemeProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
