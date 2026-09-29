import type { Metadata } from "next";
import React from "react";

import { siteConfig } from "@/constants/site-config";
import { FaqSection } from "@/components/landing/faq-section";
import { WhySection } from "@/components/landing/why-section";
import { HeroSection } from "@/components/landing/hero-section";
import { CalculatorSection } from "@/components/landing/calculator-section";
import { MortgageBrokerSection } from "@/components/landing/mortgage-broker-section";
import Testimonials from "@/components/landing/Testimonials";
import LoanCategories from "@/components/landing/LoanCategories";
import HeroWithForm from "@/components/landing/HeroWithForm";
import ServicesSection from "@/components/landing/ServicesSection";

const title = "Tax Agent Parramatta | Online TFN & Tax Returns Sydney";
const description =
  "We are a trusted tax-return agency dedicated to providing accurate, reliable, and personalized tax services for individuals and businesses.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "TFN tax return online Sydney",
    "Best home loan broker Sydney",
    "tax agent Parramatta",
    "tax accountant for small business",
    "tax return for students",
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
      <div
        className="overflow-hidden"
        style={{
          background: "linear-gradient(180deg, rgba(255, 160, 0, 0.4) 0%, rgba(255, 255, 255, 0.4) 100%)",
        }}
      >
        <HeroSection />
      </div>
      <div className="w-full max-w-[80rem] mx-auto overflow-x-hidden">
        {/* <WhySection /> */}
        <CalculatorSection />
        {/* <MortgageBrokerSection /> */}
        <ServicesSection />
        <HeroWithForm />
        <LoanCategories />
        <Testimonials />
        <FaqSection />
      </div>
    </main>
  );
}
