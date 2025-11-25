import React from "react";

import { ContactCta } from "@/components/landing/contact-cta";
import { HeroSection } from "@/components/landing/hero-section";
import { AboutSection } from "@/components/landing/about-section";
import { ServiceSection } from "@/components/landing/service-section";
import { TestimonialSection } from "@/components/landing/testimonial-section";
import { TrustedPartnerSection } from "@/components/landing/trusted-partner-section";

export default function LandingPage() {
  return (
    <main>
      <HeroSection />
      <ServiceSection />
      <AboutSection />
      <TrustedPartnerSection />
      <TestimonialSection />
      <ContactCta />
    </main>
  );
}
