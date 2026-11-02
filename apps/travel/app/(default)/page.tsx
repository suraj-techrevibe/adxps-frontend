import type { Metadata } from "next";
import React from "react";

import { siteConfig } from "@/constants/site-config";
import { FaqSection } from "@/components/landing/faq-section";
import { HeroSection } from "@/components/landing/hero-section";
import { PackageSection } from "@/components/landing/package-section";
import { HowToBookSection } from "@/components/landing/how-to-section";
import { InsuranceSection } from "@/components/landing/insurance-section";
import { HotFlightDealSection } from "@/components/landing/hot-flight-deal-section";
import { VisaAssitanceSection } from "@/components/landing/visa-assistance-section";
import LatestNewsSection from "@/components/landing/news";
import TestimonialsSection from "@/components/landing/testimonial";
import AdventureCallToAction from "@/components/landing/find-your-trip";
import SportsBlogGrid from "@/components/landing/bento";
import TravelPartnersSection from "@/components/landing/travel-partner";
import TravelNeedsSection from "@/components/landing/travel-need";

const title = "Nepal Tour Packages from Sydney | Everest Base Camp Treks";
const description =
  "We are a travel agency dedicated to providing seamless booking services and personalized travel experiences tailored to your needs and destinations.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "Nepal tour packages Australia",
    "Nepal tour packages from Sydney",
    "Everest Base Camp trek package Australia",
    "travel agency for Nepalese in Sydney",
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
    <main className="w-full">
      <HeroSection />
      <HowToBookSection />
      <HotFlightDealSection />
      <PackageSection />
      <VisaAssitanceSection />
      <InsuranceSection />

      <TravelNeedsSection />
      <TravelPartnersSection />
      <LatestNewsSection />
      <SportsBlogGrid />
      <AdventureCallToAction />
      <TestimonialsSection />
      <FaqSection />

    </main>
  );
}
