import React from "react";
import { Metadata } from "next";

import { ProfileOverview } from "@/components/profile/profile-overview";

export const metadata: Metadata = {
  title: "Profile - ADXPS Account",
};

export default function ProfilePage() {
  return (
    <section className="space-y-4 w-full">
      <h2 className="text-lg font-bold">Profile Overview</h2>
      <ProfileOverview />
    </section>
  );
}
