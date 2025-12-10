import React from "react";
import { Metadata } from "next";

import { CarrerCta } from "@/components/team/carrer-cta";
import { MeetTeamSection } from "@/components/team/meet-team-section";
import { TeamMembersSection } from "@/components/team/team-members-section";
import { SocialMediaSection } from "@/components/team/social-media-section";

export const metadata: Metadata = {
  title: "Team - AD Express Services",
  description:
    "Meet the dedicated team behind AD Express Services. Learn about the professionals who provide expert support across travel, taxation, remittance, consultancy, and our full range of services.",
};

export default function TeamPage() {
  return (
    <main>
      <MeetTeamSection />
      <TeamMembersSection />
      <SocialMediaSection />
      <CarrerCta />
    </main>
  );
}
