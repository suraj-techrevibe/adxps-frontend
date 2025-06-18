import React from "react";

import { TravelFaqSection } from "@/components/travel/travel-faq-section";
import { TravelHeroSection } from "@/components/travel/travel-hero-section";
import { TravelHowToBookSection } from "@/components/travel/travel-how-to-section";
import { TravelHotFlightDealSection } from "@/components/travel/travel-hot-flight-deal-section";
import { TravelVisaAssitanceSection } from "@/components/travel/travel-visa-assistance-section";
import { TravelTopDestinationSection } from "@/components/travel/travel-top-destination-section";

export default function TravelHomePage() {
  return (
    <main className="w-full max-w-[80rem] mx-auto">
      <TravelHeroSection />
      <TravelHowToBookSection />
      <TravelHotFlightDealSection />
      <TravelTopDestinationSection />
      <TravelVisaAssitanceSection />
      <TravelFaqSection />
    </main>
  );
}
