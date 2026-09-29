import type { Metadata } from "next";
import React from "react";

import { siteConfig } from "@/constants/site-config";
import { ContactCta } from "@/components/landing/contact-cta";
import { HeroSection } from "@/components/landing/hero-section";
import { AboutSection } from "@/components/landing/about-section";
import { ServiceSection } from "@/components/landing/service-section";
import { TestimonialSection } from "@/components/landing/testimonial-section";
import { TrustedPartnerSection } from "@/components/landing/trusted-partner-section";

const title = "AD Express Services Parramatta | Business & Migrant Services";
const description =
  "AD Express Services in Parramatta offers all-in-one business and migrant services in Australia. Visas, tax, travel, remittance and more under one roof.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "AD Express Services Parramatta",
    "business services Parramatta",
    "all-in-one migrant services Australia",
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
    <main>
      <HeroSection />
      <ServiceSection />
      <AboutSection />
      <TestimonialSection />
      <TrustedPartnerSection />
      <ContactCta />
    </main>
  );
}
