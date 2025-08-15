import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";

import { homeSiteConfig } from "@/constants/home/home-site-config";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { StoreProvider } from "@/components/providers/store-provider";
import { ProfileProvider } from "@/components/providers/profile-provider";

import "@/styles/globals.css";

const interFont = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: homeSiteConfig.name,
  description: homeSiteConfig.description,
  keywords: homeSiteConfig.keywords,
  authors: homeSiteConfig.authors,
  creator: homeSiteConfig.creator,
  metadataBase: new URL(homeSiteConfig.url),
  openGraph: homeSiteConfig.openGraph,
  twitter: homeSiteConfig.twitter,
  icons: homeSiteConfig.icons,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          data-noptimize="1"
          data-cfasync="false"
          data-wpfc-render="false"
          dangerouslySetInnerHTML={{
            __html: `
            (function () {
              var script = document.createElement("script");
              script.async = 1;
              script.src = 'https://emrld.ltd/NDUwMzIw.js?t=450320';
              document.head.appendChild(script);
            })();
          `,
          }}
        />
      </head>
      <body className={`${interFont.variable}`}>
        <StoreProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem={false}
            disableTransitionOnChange
          >
            <ProfileProvider>{children}</ProfileProvider>
            <Toaster />
          </ThemeProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
