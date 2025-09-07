import React from "react";
import { Metadata } from "next";

import { AdminListLayout } from "@/components/shared/admin-list-layout";
import { EventBookingTable } from "@/components/event/event-booking-table";

export const metadata: Metadata = {
  title: "Event Bookings - Admin Panel",
};

export default function EventListPage() {
  return (
    <AdminListLayout
      title="Event Booking"
      subtitle="Here's a list of all the event bookings."
    >
      <EventBookingTable />
    </AdminListLayout>
  );
}
