
import React from "react";
import { Metadata } from "next";
import { ProfileOverview } from "@/components/profile/profile-overview";

export const metadata: Metadata = {
  title: "Profile - AD Express Services Account",
};

export default function ProfilePage() {
  return (
    <section className="space-y-4 w-full">
      <ProfileOverview />
    </section>
  );
}
