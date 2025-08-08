import React from "react";
import { Metadata } from "next";

import { MeetTeamSection } from "@/components/home/meet-team-section";
import { CareerCtaSection } from "@/components/home/career-cta-section";
import { WelcomeNoteSection } from "@/components/home/welcome-note-section";
import { SocialMediaSection } from "@/components/home/social-media-section";
import { DayAtOfficeSection } from "@/components/home/day-at-office-section";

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
