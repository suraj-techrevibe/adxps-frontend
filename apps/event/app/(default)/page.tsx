import type { Metadata } from "next";
import React from "react";
import Link from "next/link";

import { siteConfig } from "@/constants/site-config";
import { FaqSection } from "@/components/landing/faq-section";
import { HeroSection } from "@/components/landing/hero-section";
import { CtaBannerSection } from "@/components/landing/contact-us";
import { GallerySection } from "@/components/landing/gallery-section";
import { ServicesSection } from "@/components/landing/service-section";
import { EventsSectionWrapper } from "@/components/landing/event-section-wrapper";
import PastEvents from "@/components/landing/past-events";

const title = "Event & Concert Tickets Sydney | AD Events";
const description =
  "We are a trusted agency providing secure and efficient ticket booking for concerts, sports, and events.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "buy event tickets Sydney",
    "concert ticket booking Sydney",
    "event organisers Parramatta",
  ],
  openGraph: {
    ...siteConfig.openGraph,
    title,
    description,
  },
  twitter: {
    ...siteConfig.twitter,
    title,
    description,
  },
};

export default function LandingPage() {
  return (
    <main className="w-full mx-auto">
      <HeroSection />
      <EventsSectionWrapper />
      <ServicesSection />
      <PastEvents />
      <GallerySection />
      <CtaBannerSection />
      <FaqSection />
    </main>
  );
}
