import React from "react";
import { Metadata } from "next";

import { ListLayout } from "@/components/layout/list-layout";
import { KirtanSaanjhPartnerTable } from "@/components/kirtan-saanjh/kirtan-saanjh-partner-table";

export const metadata: Metadata = {
  title: "Kirtan Saanjh Partners - Admin Panel",
};

export default function KirtanSaanjhPartnerListPage() {
  return (
    <ListLayout
      title="Partners"
      subtitle="Here's a list of all the Kirtan Saanjh partner registrations."
    >
      <KirtanSaanjhPartnerTable />
    </ListLayout>
  );
}
