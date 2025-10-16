import React from "react";

import { FaqSection } from "@/components/landing/faq-section";
import { HeroSection } from "@/components/landing/hero-section";
import { VisaSection } from "@/components/landing/visa-section";
import { ServiceSection } from "@/components/landing/service-section";

export default function LandingPage() {
  return (
    <main className="w-full max-w-[80rem] mx-auto">
      <HeroSection />
      <ServiceSection />
      <VisaSection />
      <FaqSection />
    </main>
  );
}
