import React from "react";
import { Metadata } from "next";

import { ViewLayout } from "@/components/layout/view-layout";
import { ConsultAppointmentBookingDetail } from "@/components/consult/consult-appointment-booking-detail";

export const metadata: Metadata = {
  title: "Consult Appointment Booking Detail - Admin Panel",
};

export default function ConsultAppointmentBookingDetailPage() {
  return (
    <ViewLayout
      title="Consult Appointment Booking Detail"
      subtitle="Here's a detailed information about a consult appointment booking."
      fallbackRoute="/consult-appointment-bookings"
    >
      <ConsultAppointmentBookingDetail />
    </ViewLayout>
  );
}
