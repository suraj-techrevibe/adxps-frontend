import React from "react";

import { ConsultHeroSection } from "@/components/consult/consult-hero-section";
import { ConsultServiceSection } from "@/components/consult/consult-service-section";

export default function ConsultHomePage() {
  return (
    <main className="w-full max-w-[80rem] mx-auto">
      <ConsultHeroSection />
      <ConsultServiceSection />
    </main>
  );
}
