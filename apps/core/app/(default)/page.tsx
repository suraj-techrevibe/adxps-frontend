import React from "react";

import { FaqSection } from "@/components/landing/faq-section";
import { HeroSection } from "@/components/landing/hero-section";
import { AboutSection } from "@/components/landing/about-section";
import { ServiceSection } from "@/components/landing/service-section";
import { TaxationNoticeDialog } from "@/components/landing/taxation-notice-dialog";
import { TrustedPartnerSection } from "@/components/landing/trusted-partner-section";

export default function LandingPage() {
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
