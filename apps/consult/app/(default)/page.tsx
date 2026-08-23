import React from "react";

import { FaqSection } from "@/components/landing/faq-section";
import { HeroSection } from "@/components/landing/hero-section";
import { VisaSection } from "@/components/landing/visa-section";
import { ServiceSection } from "@/components/landing/service-section";
import { WhyChooseUsSection } from "@/components/landing/why-choose-us-section";
import { StatisticsSection } from "@/components/landing/statistics-section";
import { HowItWorksSection } from "@/components/landing/how-it-works-section";

export default function LandingPage() {
  return (
    <main className="w-full overflow-x-hidden">
      <HeroSection />
      <WhyChooseUsSection />
      <ServiceSection />
      <StatisticsSection />
      <VisaSection />
      <HowItWorksSection />
      <FaqSection />
    </main>
  );
}