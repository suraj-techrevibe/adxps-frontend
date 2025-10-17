import React from "react";

import { FaqSection } from "@/components/landing/faq-section";
import { HeroSection } from "@/components/landing/hero-section";
import { FeaturedSection } from "@/components/landing/featured-section";
import { CategorySection } from "@/components/landing/category-section";

export default function LandingPage() {
  return (
    <main className="w-full max-w-[80rem] mx-auto">
      <HeroSection />
      <FeaturedSection />
      <CategorySection />
      <FaqSection />
    </main>
  );
}
