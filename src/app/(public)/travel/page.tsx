import React from "react";

import { TravelFaqSection } from "@/components/travel/travel-faq-section";
import { TravelHeroSection } from "@/components/travel/travel-hero-section";
import { TravelHowToBookSection } from "@/components/travel/travel-how-to-section";
import { TravelDestinationSection } from "@/components/travel/travel-destination-section";

export default function TravelHomePage() {
  return (
    <main className="w-full max-w-[80rem] mx-auto">
      <TravelHeroSection />
      <TravelHowToBookSection />
      <TravelDestinationSection />
      <TravelFaqSection />
    </main>
  );
}
