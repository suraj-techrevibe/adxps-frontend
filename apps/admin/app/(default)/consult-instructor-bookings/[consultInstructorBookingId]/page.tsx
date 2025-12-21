import React from "react";
import { Metadata } from "next";

import { ViewLayout } from "@/components/layout/view-layout";
import { ConsultInstructorBookingDetail } from "@/components/consult/consult-instructor-booking-detail";

export const metadata: Metadata = {
  title: "Consult Instructor Booking Detail - Admin Panel",
};

export default function ConsultInstructorBookingDetailPage() {
  return (
    <ViewLayout
      title="Consult Instructor Booking Detail"
      subtitle="Here's a detailed information about a consult instructor booking."
      fallbackRoute="/consult-instructor-bookings"
    >
      <ConsultInstructorBookingDetail />
    </ViewLayout>
  );
}
