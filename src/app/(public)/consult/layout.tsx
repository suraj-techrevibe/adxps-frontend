import React from "react";
import { Metadata } from "next";

import { ConsultHeader } from "@/components/consult/consult-header";
import { ConsultFooter } from "@/components/consult/consult-footer";
import { consultSiteConfig } from "@/constants/consult/consult-site-config";

export const metadata: Metadata = {
  title: consultSiteConfig.name,
  description: consultSiteConfig.description,
  keywords: consultSiteConfig.keywords,
  authors: consultSiteConfig.authors,
  creator: consultSiteConfig.creator,
  metadataBase: new URL(consultSiteConfig.url),
  openGraph: consultSiteConfig.openGraph,
  twitter: consultSiteConfig.twitter,
  icons: consultSiteConfig.icons,
};

export default function ConsultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <ConsultHeader />
      {children}
      <ConsultFooter />
    </>
  );
}
