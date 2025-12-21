import React from "react";
import { Metadata } from "next";

import { ListLayout } from "@/components/layout/list-layout";
import { TravelPackageBookingTable } from "@/components/travel/travel-package-booking-table";

export const metadata: Metadata = {
  title: "Travel Package Booking - Admin Panel",
};

export default function TravelPackageBookingListPage() {
  return (
    <ListLayout
      title="Travel Package Booking"
      subtitle="Here's a list of all the travel package bookings."
    >
      <TravelPackageBookingTable />
    </ListLayout>
  );
}
