import React from "react";

import { ConsultFaqSection } from "@/components/consult/consult-faq-section";
import { ConsultHeroSection } from "@/components/consult/consult-hero-section";
import { ConsultVisaSection } from "@/components/consult/consult-visa-section";
import { ConsultServiceSection } from "@/components/consult/consult-service-section";

export default function ConsultHomePage() {
  return (
    <main className="w-full max-w-[80rem] mx-auto">
      <ConsultHeroSection />
      <ConsultServiceSection />
      <ConsultVisaSection />
      <ConsultFaqSection />
    </main>
  );
}
