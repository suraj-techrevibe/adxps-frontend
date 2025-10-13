import React from "react";
import { Metadata } from "next";

import { MeetTeamSection } from "@/components/behind-the-scene/meet-team-section";
import { CareerCtaSection } from "@/components/behind-the-scene/career-cta-section";
import { SocialMediaSection } from "@/components/behind-the-scene/social-media-section";
import { WelcomeNoteSection } from "@/components/behind-the-scene/welcome-note-section";
import { DayAtOfficeSection } from "@/components/behind-the-scene/day-at-office-section";

export const metadata: Metadata = {
  title: "Behind the Scene - AD Express Services",
  description:
    "Discover the people, processes, and passion that power AD Express Services behind the scenes.",
};

export default function BehindTheScenePage() {
  return (
    <main className="w-full max-w-[80rem] mx-auto">
      <WelcomeNoteSection />
      <MeetTeamSection />
      <DayAtOfficeSection />
      <SocialMediaSection />
      <CareerCtaSection />
    </main>
  );
}
