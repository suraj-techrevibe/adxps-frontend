import type { Metadata } from "next";
import React from "react";
import Link from "next/link";

import { siteConfig } from "@/constants/site-config";
import { FaqSection } from "@/components/landing/faq-section";
import { HeroSection } from "@/components/landing/hero-section";
import { CtaBannerSection } from "@/components/landing/contact-us";
import { GallerySection } from "@/components/landing/gallery-section";
import { ServicesSection } from "@/components/landing/service-section";
import { EventsSectionWrapper } from "@/components/landing/event-section-wrapper";
import PastEvents from "@/components/landing/past-events";

const title = "Event & Concert Tickets Sydney | AD Events";
const description =
  "We are a trusted agency providing secure and efficient ticket booking for concerts, sports, and events.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "buy event tickets Sydney",
    "concert ticket booking Sydney",
    "event organisers Parramatta",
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
    <main className="w-full mx-auto">
      <HeroSection />

      {/* Become Organiser CTA */}
      <div className="w-full bg-[#1e2a6e] py-4">
        <div className="max-w-[80rem] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/90 text-sm font-medium">
            Want to host your own event? Join our growing community of event organisers.
          </p>
          <Link
            href="/become-organizer"
            className="shrink-0 bg-[#f5a623] hover:bg-[#e09610] text-white text-xs font-semibold uppercase tracking-widest px-6 py-2.5 transition-colors"
          >
            Click here to become an Organiser
          </Link>
        </div>
      </div>

      <EventsSectionWrapper />
      <ServicesSection />
      <PastEvents />
      <GallerySection />
      <CtaBannerSection />
      <FaqSection />
    </main>
  );
}
