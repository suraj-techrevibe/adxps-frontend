import React from "react";

import { FaqSection } from "@/components/home/faq-section";
import { HeroSection } from "@/components/home/hero-section";
import { AboutSection } from "@/components/home/about-section";
import { ServiceSection } from "@/components/home/service-section";
import { TaxationNoticeDialog } from "@/components/home/taxation-notice-dialog";
import { TrustedPartnerSection } from "@/components/home/trusted-partner-section";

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
