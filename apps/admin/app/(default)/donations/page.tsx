import React from "react";
import { Metadata } from "next";

import { DonationTable } from "@/components/donation/donation-table";
import { ListLayout } from "@/components/layout/list-layout";

export const metadata: Metadata = {
  title: "Donations - Admin Panel",
};

export default function DonationsListPage() {
  return (
    <ListLayout
      title="Donations"
      subtitle="Here's a list of all the donations received."
    >
      <DonationTable />
    </ListLayout>
  );
}
