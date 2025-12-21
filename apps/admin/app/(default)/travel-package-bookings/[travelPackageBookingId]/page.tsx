import React from "react";
import { Metadata } from "next";

import { ViewLayout } from "@/components/layout/view-layout";
import { TravelPackageBookingDetail } from "@/components/travel/travel-package-booking-detail";

export const metadata: Metadata = {
  title: "Travel Package Booking Detail - Admin Panel",
};

export default function TravelPackageBookingDetailPage() {
  return (
    <ViewLayout
      title="Travel Package Booking Detail"
      subtitle="Here's a detailed information about a travel package booking."
      fallbackRoute="/travel-package-bookings"
    >
      <TravelPackageBookingDetail />
    </ViewLayout>
  );
}
