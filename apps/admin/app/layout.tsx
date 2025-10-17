import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "@workspace/ui/styles/globals.css";

import { UserRoleEnum } from "@workspace/types/user";
import { siteConfig } from "@/constants/shared/site-config";

import { Toaster } from "@workspace/ui/components/sonner";
import { StoreProvider } from "@/components/provider/store-provider";
import { ThemeProvider } from "@workspace/ui/components/theme-provider";
import { ProfileProvider } from "@/components/provider/profile-provider";
import { AccessControlLayout } from "@/components/layout/access-control-layout";

const fontSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
});

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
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
        className={`${fontSans.variable} ${fontMono.variable} font-sans antialiased `}
      >
        <StoreProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem={false}
            disableTransitionOnChange
          >
            <ProfileProvider>
              <AccessControlLayout
                allowedRoles={[UserRoleEnum.ADMIN, UserRoleEnum.SUPER_ADMIN]}
              >
                {children}
              </AccessControlLayout>
            </ProfileProvider>
            <Toaster />
          </ThemeProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
