import React from "react";
import { Metadata } from "next";

import { ListLayout } from "@/components/layout/list-layout";
import { KirtanSaanjhContributionTable } from "@/components/kirtan-saanjh/kirtan-saanjh-contribution-table";

export const metadata: Metadata = {
  title: "Kirtan Saanjh Donations - Admin Panel",
};

export default function KirtanSaanjhDonationListPage() {
  return (
    <ListLayout
      title="Donations"
      subtitle="Here's a list of all the Kirtan Saanjh donations."
    >
      <KirtanSaanjhContributionTable />
    </ListLayout>
  );
}
