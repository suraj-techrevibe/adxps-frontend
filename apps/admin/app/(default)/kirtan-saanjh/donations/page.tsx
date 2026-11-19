import React from "react";
import { Metadata } from "next";

import { ListLayout } from "@/components/layout/list-layout";
import { KirtanSaanjhContributionTable } from "@/components/kirtan-saanjh/kirtan-saanjh-contribution-table";

export const metadata: Metadata = {
  title: "Kirtan Saanjh Contributions - Admin Panel",
};

export default function KirtanSaanjhDonationListPage() {
  return (
    <ListLayout
      title="Contributions"
      subtitle="Here's a list of all the Kirtan Saanjh contributions."
    >
      <KirtanSaanjhContributionTable />
    </ListLayout>
  );
}
