import React from "react";

import { FaqSection } from "@/components/landing/faq-section";
import { WhySection } from "@/components/landing/why-section";
import { HeroSection } from "@/components/landing/hero-section";
import { CalculatorSection } from "@/components/landing/calculator-section";
import { MortgageBrokerSection } from "@/components/landing/mortgage-broker-section";
import Testimonials from "@/components/landing/Testimonials";
import LoanCategories from "@/components/landing/LoanCategories";
import HeroWithForm from "@/components/landing/HeroWithForm";
import ServicesSection from "@/components/landing/ServicesSection";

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
