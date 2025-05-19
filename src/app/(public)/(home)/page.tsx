import React from "react";

import { HomeHeroSection } from "@/components/home/home-hero-section";
import { HomeAboutSection } from "@/components/home/home-about-section";
import { HomeServiceSection } from "@/components/home/home-service-section";

export default function HomePage() {
  return (
    <main className="w-full max-w-[84rem] mx-auto">
      <HomeHeroSection />
      <HomeAboutSection />
      <HomeServiceSection />
    </main>
  );
}
