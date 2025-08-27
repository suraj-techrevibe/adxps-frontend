import React from "react";
import { Metadata } from "next";

import { EventHeader } from "@/components/event/event-header";
import { EventFooter } from "@/components/event/event-footer";
import { eventSiteConfig } from "@/constants/event/event-site-config";

export const metadata: Metadata = {
  title: eventSiteConfig.name,
  description: eventSiteConfig.description,
  keywords: eventSiteConfig.keywords,
  authors: eventSiteConfig.authors,
  creator: eventSiteConfig.creator,
  metadataBase: new URL(eventSiteConfig.url),
  openGraph: eventSiteConfig.openGraph,
  twitter: eventSiteConfig.twitter,
  icons: eventSiteConfig.icons,
};

export default function EventLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <EventHeader />
      {children}
      <EventFooter />
    </>
  );
}
