import React from "react";
import { Metadata } from "next";

import { TravelHeader } from "@/components/travel/travel-header";
import { TravelFooter } from "@/components/travel/travel-footer";
import { travelSiteConfig } from "@/constants/travel/travel-site-config";

export const metadata: Metadata = {
  title: travelSiteConfig.name,
  description: travelSiteConfig.description,
  keywords: travelSiteConfig.keywords,
  authors: travelSiteConfig.authors,
  creator: travelSiteConfig.creator,
  metadataBase: new URL(travelSiteConfig.url),
  openGraph: travelSiteConfig.openGraph,
  twitter: travelSiteConfig.twitter,
  icons: travelSiteConfig.icons,
};

export default function TaxationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <TravelHeader />
      {children}
      <TravelFooter />
    </>
  );
}
