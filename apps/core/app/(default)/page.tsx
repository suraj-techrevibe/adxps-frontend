import React from "react";

import { FaqSection } from "@/components/faq-section";
import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { ServiceSection } from "@/components/service-section";
import { TaxationNoticeDialog } from "@/components/taxation-notice-dialog";
import { TrustedPartnerSection } from "@/components/trusted-partner-section";

export default function HomePage() {
  return (
    <main className="w-full max-w-[80rem] mx-auto">
      <HeroSection />
      <AboutSection />
      <ServiceSection />
      <TrustedPartnerSection />
      <FaqSection />
      <TaxationNoticeDialog />
    </main>
  );
}
