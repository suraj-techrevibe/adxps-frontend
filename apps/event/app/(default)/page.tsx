import React from "react";

import { FaqSection } from "@/components/landing/faq-section";
import { HeroSection } from "@/components/landing/hero-section";
import { FeaturedSection } from "@/components/landing/featured-section";
import { CategorySection } from "@/components/landing/category-section";
import { CtaBannerSection } from "@/components/landing/contact-us";
import { GallerySection } from "@/components/landing/gallery-section";
import { ServicesSection } from "@/components/landing/service-section";
import { EventsSectionWrapper } from "@/components/landing/event-section-wrapper";
import PastEvents from "@/components/landing/past-events";

export default function LandingPage() {
  return (
    <main className="w-full mx-auto">
      <HeroSection />
      <EventsSectionWrapper />
      {/* <FeaturedSection /> */}
      {/* <CategorySection /> */}
      <ServicesSection />
      <PastEvents />
      <GallerySection />
      <CtaBannerSection />
      <FaqSection />
    </main>
  );
}
