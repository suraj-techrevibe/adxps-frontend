import React from "react";
import { Metadata } from "next";

import { TravelFlightDealTable } from "@/components/travel/travel-flight-deal-table";
import { AdminListLayout } from "@/components/shared/admin-list-layout";

export const metadata: Metadata = {
  title: "Flight Deals - Admin Panel",
};

export default function FligtDealListPage() {
  return (
    <AdminListLayout
      title="Flight Deals"
      subtitle="Here's a list of all the flight deals."
      createPagePathname="/admin/flight-deals/create"
    >
      <TravelFlightDealTable />
    </AdminListLayout>
  );
}
