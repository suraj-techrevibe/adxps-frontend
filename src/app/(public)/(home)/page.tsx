import React from "react";

import { HomeFaqSection } from "@/components/home/home-faq-section";
import { HomeHeroSection } from "@/components/home/home-hero-section";
import { HomeAboutSection } from "@/components/home/home-about-section";
import { HomeServiceSection } from "@/components/home/home-service-section";
import { HomeTrustedPartnerSection } from "@/components/home/home-trusted-partner-section";
import { TaxationNoticeDialog } from "@/components/home/taxation-notice-dialog";

export default function HomePage() {
  return (
    <main className="w-full max-w-[80rem] mx-auto">
      <HomeHeroSection />
      <HomeAboutSection />
      <HomeServiceSection />
      <HomeTrustedPartnerSection />
      <HomeFaqSection />
      <TaxationNoticeDialog />
    </main>
  );
}
