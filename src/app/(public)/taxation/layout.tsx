import React from "react";
import { Metadata } from "next";

import { TaxationHeader } from "@/components/taxation/taxation-header";
import { TaxationFooter } from "@/components/taxation/taxation-footer";
import { taxationSiteConfig } from "@/constants/taxation/taxation-site-config";

export const metadata: Metadata = {
  title: taxationSiteConfig.name,
  description: taxationSiteConfig.description,
  keywords: taxationSiteConfig.keywords,
  authors: taxationSiteConfig.authors,
  creator: taxationSiteConfig.creator,
  metadataBase: new URL(taxationSiteConfig.url),
  openGraph: taxationSiteConfig.openGraph,
  twitter: taxationSiteConfig.twitter,
  icons: taxationSiteConfig.icons,
};

export default function TaxationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <TaxationHeader />
      {children}
      <TaxationFooter />
    </>
  );
}
