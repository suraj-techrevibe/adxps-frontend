import React from "react";
import { Metadata } from "next";

import { ListLayout } from "@/components/layout/list-layout";
import { TravelFlightBookingTable } from "@/components/travel/travel-flight-booking-table";

export const metadata: Metadata = {
  title: "Travel Flight Booking - Admin Panel",
};

export default function TravelFlightBookingListPage() {
  return (
    <ListLayout
      title="Travel Flight Booking"
      subtitle="Here's a list of all the travel flight bookings."
    >
      <TravelFlightBookingTable />
    </ListLayout>
  );
}
