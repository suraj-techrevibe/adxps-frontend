import React from "react";

import { FaqSection } from "@/components/landing/faq-section";
import { WhySection } from "@/components/landing/why-section";
import { HeroSection } from "@/components/landing/hero-section";
import { CalculatorSection } from "@/components/landing/calculator-section";
import { MortgageBrokerSection } from "@/components/landing/mortgage-broker-section";

export default function LandingPage() {
  return (
    <main className="w-full max-w-[80rem] mx-auto">
      <HeroSection />
      <WhySection />
      <CalculatorSection />
      <MortgageBrokerSection />
      <FaqSection />
    </main>
  );
}
