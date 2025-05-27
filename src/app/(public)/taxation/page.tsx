import React from "react";

import { TaxReturnFaqSection } from "@/components/tax-return/tax-return-faq-section";
import { TaxReturnWhySection } from "@/components/tax-return/tax-return-why-section";
import { TaxReturnHeroSection } from "@/components/tax-return/tax-return-hero-section";
import { TaxReturnCalculatorSection } from "@/components/tax-return/tax-return-calculator-section";

export default function TaxationHomePage() {
  return (
    <main className="w-full max-w-[80rem] mx-auto">
      <TaxReturnHeroSection />
      <TaxReturnWhySection />
      <TaxReturnCalculatorSection />
      <TaxReturnFaqSection />
    </main>
  );
}
