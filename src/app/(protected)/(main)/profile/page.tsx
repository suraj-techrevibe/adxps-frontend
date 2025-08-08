import React from "react";
import { Metadata } from "next";

import { ProfileDetail } from "@/components/profile/profile-detail";

export const metadata: Metadata = {
  title: "Profile",
};

export default function ProfilePage() {
  return (
    <main className="w-full max-w-[80rem] mx-auto">
      <ProfileDetail />
    </main>
  );
}
