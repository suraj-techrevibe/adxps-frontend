import React from "react";
import { Metadata } from "next";

import { ListLayout } from "@/components/layout/list-layout";
import { ConsultAppointmentBookingTable } from "@/components/consult/consult-appointment-booking-table";

export const metadata: Metadata = {
  title: "Consult Appointment Booking - Admin Panel",
};

export default function ConsultAppointmentBookingListPage() {
  return (
    <ListLayout
      title="Consult Appointment Booking"
      subtitle="Here's a list of all the consult appointment bookings."
    >
      <ConsultAppointmentBookingTable />
    </ListLayout>
  );
}
