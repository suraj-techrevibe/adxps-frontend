import React from "react";
import { Metadata } from "next";

import { AdminViewLayout } from "@/components/shared/admin-view-layout";
import { EventBookingDetail } from "@/components/event/event-booking-detail";

export const metadata: Metadata = {
  title: "Event Booking Detail - Admin Panel",
};

export default function EventBookingDetailPage() {
  return (
    <AdminViewLayout
      title="Event Booking Detail"
      subtitle="Here's a detailed information about an event booking."
      fallbackRoute="/admin/event-bookings"
    >
      <EventBookingDetail />
    </AdminViewLayout>
  );
}
