import type { Metadata } from "next";
import React from "react";

import { siteConfig } from "@/constants/site-config";
import { ContactCta } from "@/components/landing/contact-cta";
import { HeroSection } from "@/components/landing/hero-section";
import { AboutSection } from "@/components/landing/about-section";
import { ServiceSection } from "@/components/landing/service-section";
import { TestimonialSection } from "@/components/landing/testimonial-section";
import { TrustedPartnerSection } from "@/components/landing/trusted-partner-section";

const title = "AD Express Services | Sydney-Based Business & Migrant Services";
const description =
  "AD Express Services is Sydney-based and provides services in Australia. Visas, tax, travel, remittance and more under one roof.";

const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://www.adxps.com.au/#website",
      "url": "https://www.adxps.com.au",
      "name": "AD Express Services",
      "alternateName": ["AD Express", "ADXPS", "adxps.com.au"],
      "description": description,
      "publisher": {
        "@id": "https://www.adxps.com.au/#organization",
      },
    },
    {
      "@type": "Organization",
      "@id": "https://www.adxps.com.au/#organization",
      "name": "AD Express Services",
      "alternateName": "ADXPS",
      "url": "https://www.adxps.com.au",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.adxps.com.au/icons/web-app-manifest-512x512.png",
      },
    },
  ],
};

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://www.adxps.com.au",
  },
  keywords: [
    "AD Express Services Sydney",
    "Sydney based business services",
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
      />
      <HeroSection />
      <ServiceSection />
      <AboutSection />
      <TestimonialSection />
      <TrustedPartnerSection />
      <ContactCta />
    </main>
  );
}
