import React from "react";

import { TravelFaqSection } from "@/components/travel/travel-faq-section";
import { TravelHeroSection } from "@/components/travel/travel-hero-section";
import { TravelPackageSection } from "@/components/travel/travel-package-section";
import { TravelHowToBookSection } from "@/components/travel/travel-how-to-section";
import { TravelInsuranceSection } from "@/components/travel/travel-insurance-section";
import { TravelDashainOfferNotice } from "@/components/travel/travel-dashain-offer-notice";
import { TravelHotFlightDealSection } from "@/components/travel/travel-hot-flight-deal-section";
import { TravelVisaAssitanceSection } from "@/components/travel/travel-visa-assistance-section";

export default function TravelHomePage() {
  return (
    <main className="w-full max-w-[80rem] mx-auto">
      <TravelHeroSection />
      <TravelHowToBookSection />
      <TravelHotFlightDealSection />
      <TravelPackageSection />
      <TravelVisaAssitanceSection />
      <TravelInsuranceSection />
      <TravelFaqSection />
      <TravelDashainOfferNotice />
    </main>
  );
}
