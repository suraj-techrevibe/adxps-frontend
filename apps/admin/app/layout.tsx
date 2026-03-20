import type { Metadata } from "next";
import { IBM_Plex_Mono, Open_Sans, Outfit } from "next/font/google";

import "@workspace/ui/styles/globals.css";

import { UserRoleEnum } from "@workspace/types/user";
import { siteConfig } from "@/constants/shared/site-config";

import { Toaster } from "@workspace/ui/components/sonner";
import { StoreProvider } from "@/components/provider/store-provider";
import { ThemeProvider } from "@workspace/ui/components/theme-provider";
import { ProfileProvider } from "@/components/provider/profile-provider";
import { AccessControlLayout } from "@/components/layout/access-control-layout";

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
        className={`${fontSans.variable} ${fontDisplay.variable} ${fontMono.variable} font-sans antialiased `}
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
                allowedRoles={[
                  UserRoleEnum.ADMIN,
                  UserRoleEnum.SUPER_ADMIN,
                  UserRoleEnum.EVENT_ADMIN,
                  UserRoleEnum.TRAVEL_ADMIN,
                  UserRoleEnum.CONSULT_ADMIN,
                  UserRoleEnum.TAXATION_ADMIN
                ]}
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
