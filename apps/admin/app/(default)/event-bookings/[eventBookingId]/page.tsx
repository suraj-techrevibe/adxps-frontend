import React from "react";
import { Metadata } from "next";

import { ViewLayout } from "@/components/layout/view-layout";
import { EventBookingDetail } from "@/components/event/event-booking-detail";

export const metadata: Metadata = {
  title: "Event Booking Detail - Admin Panel",
};

export default function EventBookingDetailPage() {
  return (
    <ViewLayout
      title="Event Booking Detail"
      subtitle="Here's a detailed information about an event booking."
      fallbackRoute="/event-bookings"
    >
      <EventBookingDetail />
    </ViewLayout>
  );
}
