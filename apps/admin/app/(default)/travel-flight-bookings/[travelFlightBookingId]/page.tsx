import React from "react";
import { Metadata } from "next";

import { ViewLayout } from "@/components/layout/view-layout";
import { TravelFlightBookingDetail } from "@/components/travel/travel-flight-booking-detail";

export const metadata: Metadata = {
  title: "Travel Flight Booking Detail - Admin Panel",
};

export default function TravelFlightBookingDetailPage() {
  return (
    <ViewLayout
      title="Travel Flight Booking Detail"
      subtitle="Here's a detailed information about a travel flight booking."
      fallbackRoute="/travel-flight-bookings"
    >
      <TravelFlightBookingDetail />
    </ViewLayout>
  );
}
