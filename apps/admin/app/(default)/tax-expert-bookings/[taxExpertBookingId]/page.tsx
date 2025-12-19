import React from "react";
import { Metadata } from "next";

import { ViewLayout } from "@/components/layout/view-layout";
import { TaxExpertBookingDetail } from "@/components/taxation/tax-expert-booking-detail";

export const metadata: Metadata = {
  title: "Tax Expert Booking Detail - Admin Panel",
};

export default function TaxExpertBookingDetailPage() {
  return (
    <ViewLayout
      title="Tax Expert Booking Detail"
      subtitle="Here's a detailed information about a tax expert booking."
      fallbackRoute="/tax-expert-bookings"
    >
      <TaxExpertBookingDetail />
    </ViewLayout>
  );
}
