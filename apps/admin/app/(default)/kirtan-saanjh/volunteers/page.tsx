import React from "react";
import { Metadata } from "next";

import { ListLayout } from "@/components/layout/list-layout";
import { KirtanSaanjhVolunteerTable } from "@/components/kirtan-saanjh/kirtan-saanjh-volunteer-table";

export const metadata: Metadata = {
  title: "Kirtan Saanjh Volunteers - Admin Panel",
};

export default function KirtanSaanjhVolunteerListPage() {
  return (
    <ListLayout
      title="Volunteers"
      subtitle="Here's a list of all the Kirtan Saanjh volunteer registrations."
    >
      <KirtanSaanjhVolunteerTable />
    </ListLayout>
  );
}
