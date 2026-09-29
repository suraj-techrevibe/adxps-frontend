import type { Metadata } from "next";
import React from "react";

import { siteConfig } from "@/constants/site-config";
import { FaqSection } from "@/components/landing/faq-section";
import { HeroSection } from "@/components/landing/hero-section";
import { VisaSection } from "@/components/landing/visa-section";
import { ServiceSection } from "@/components/landing/service-section";
import { WhyChooseUsSection } from "@/components/landing/why-choose-us-section";
import { StatisticsSection } from "@/components/landing/statistics-section";
import { HowItWorksSection } from "@/components/landing/how-it-works-section";

const title = "Trusted Migration Agent in Parramatta | AD Consult";
const description =
  "We offer comprehensive and professional consultation services to students and professionals who aspire to pursue higher education or career opportunities abroad.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "Best migration agent in Parramatta",
    "AD Consult",
    "skilled work regional visa benefits",
  ],
  openGraph: {
    ...siteConfig.openGraph,
    title,
    description,
  },
  twitter: {
    ...siteConfig.twitter,
    title,
    description,
  },
};

export default function LandingPage() {
  return (
    <main className="w-full overflow-x-hidden">
      <HeroSection />
      <WhyChooseUsSection />
      <ServiceSection />
      <StatisticsSection />
      <VisaSection />
      <HowItWorksSection />
      <FaqSection />
    </main>
  );
}