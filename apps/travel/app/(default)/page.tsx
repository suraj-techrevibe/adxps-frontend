import React from "react";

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
