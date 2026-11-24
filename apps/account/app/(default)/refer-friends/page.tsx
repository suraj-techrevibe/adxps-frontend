import React from "react";
import { Metadata } from "next";

import { ReferralOverview } from "@/components/referral/referral-overview";

export const metadata: Metadata = {
  title: "Refer Friends - AD Express Services Account",
};

export default function ReferFriendsPage() {
  return (
    <section className="space-y-4 w-full min-h-screen">
      <h2 className="text-lg font-bold">Refer Friends</h2>
      <ReferralOverview />
    </section>
  );
}
