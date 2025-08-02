import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";

import { ThemeProvider } from "@/components/providers/theme-provider";
import { StoreProvider } from "@/components/providers/store-provider";

import "@/styles/globals.css";
import { ProfileProvider } from "@/components/providers/profile-provider";

const interFont = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AD Express Services",
  description:
    "We provide smart, reliable solutions tailored to your life and business. Discover convenience, trust, and excellence with our all-in-one agency.",
  icons: [
    { rel: "icon", url: "/icons/favicon.ico", sizes: "any" },
    { rel: "shorcut", url: "/icons/icon.png", sizes: "any" },
    { rel: "apple", url: "/icons/apple-icon.png", sizes: "any" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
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
