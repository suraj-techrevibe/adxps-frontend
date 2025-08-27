import React from "react";

import { EventFaqSection } from "@/components/event/event-faq-section";
import { EventHeroSection } from "@/components/event/event-hero-section";
import { EventFeaturedSection } from "@/components/event/event-featured-section";
import { EventCategorySection } from "@/components/event/event-category-section";

export default function EventsHomePage() {
  return (
    <main className="w-full max-w-[80rem] mx-auto">
      <EventHeroSection />
      <EventFeaturedSection />
      <EventCategorySection />
      <EventFaqSection />
    </main>
  );
}
