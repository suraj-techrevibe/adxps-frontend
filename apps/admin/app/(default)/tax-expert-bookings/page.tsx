import React from "react";
import { Metadata } from "next";

import { ListLayout } from "@/components/layout/list-layout";
import { TaxExpertBookingTable } from "@/components/taxation/tax-expert-booking-table";

export const metadata: Metadata = {
  title: "Tax Expert Booking - Admin Panel",
};

export default function TaxExpertBookingListPage() {
  return (
    <ListLayout
      title="Tax Expert Booking"
      subtitle="Here's a list of all the tax expert bookings."
    >
      <TaxExpertBookingTable />
    </ListLayout>
  );
}
