import React from "react";

import { FaqSection } from "@/components/landing/faq-section";
import { HeroSection } from "@/components/landing/hero-section";
import { PackageSection } from "@/components/landing/package-section";
import { HowToBookSection } from "@/components/landing/how-to-section";
import { InsuranceSection } from "@/components/landing/insurance-section";
import { HotFlightDealSection } from "@/components/landing/hot-flight-deal-section";
import { VisaAssitanceSection } from "@/components/landing/visa-assistance-section";

export default function LandingPage() {
  return (
    <main className="w-full max-w-[80rem] mx-auto">
      <HeroSection />
      <HowToBookSection />
      <HotFlightDealSection />
      <PackageSection />
      <VisaAssitanceSection />
      <InsuranceSection />
      <FaqSection />
    </main>
  );
}
