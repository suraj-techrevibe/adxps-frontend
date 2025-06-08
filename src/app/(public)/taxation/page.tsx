import React from "react";

import { TaxationFaqSection } from "@/components/taxation/taxation-faq-section";
import { TaxationWhySection } from "@/components/taxation/taxation-why-section";
import { TaxationHeroSection } from "@/components/taxation/taxation-hero-section";
import { TaxationCalculatorSection } from "@/components/taxation/taxation-calculator-section";

export default function TaxationHomePage() {
  return (
    <main className="w-full max-w-[80rem] mx-auto">
      <TaxationHeroSection />
      <TaxationWhySection />
      <TaxationCalculatorSection />
      <TaxationFaqSection />
    </main>
  );
}
