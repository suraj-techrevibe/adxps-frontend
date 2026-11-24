import React from "react";
import { Metadata } from "next";

import { LoyaltyOverview } from "@/components/loyalty/loyalty-overview";
import { LoyaltyTransactionList } from "@/components/loyalty/loyalty-transaction-list";

export const metadata: Metadata = {
  title: "AD Coins - AD Express Services Account",
};

export default function AdCoinOverviewPage() {
  return (
    <section className="space-y-4 w-full min-h-screen">
      <h2 className="text-lg font-bold">AD Coins Overview</h2>
      <LoyaltyOverview />
      <LoyaltyTransactionList />
    </section>
  );
}
