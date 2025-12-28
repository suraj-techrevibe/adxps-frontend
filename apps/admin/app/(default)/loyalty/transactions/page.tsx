import React from "react";
import { Metadata } from "next";

import { ListLayout } from "@/components/layout/list-layout";
import { LoyaltyTransactionTable } from "@/components/loyalty/loyalty-transaction-table";

export const metadata: Metadata = {
  title: "AD Coins History - Admin Panel",
};

export default function LoyaltyTransactionListPage() {
  return (
    <ListLayout
      title="AD Coins History"
      subtitle="Here's a list of all the transactions related to AD coins."
    >
      <LoyaltyTransactionTable />
    </ListLayout>
  );
}
