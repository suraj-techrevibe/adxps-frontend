import React from "react";
import { Metadata } from "next";

import { ListLayout } from "@/components/layout/list-layout";
import { ConsultInstructorBookingTable } from "@/components/consult/consult-instructor-booking-table";

export const metadata: Metadata = {
  title: "Consult Instructor Booking - Admin Panel",
};

export default function ConsultInstructorBookingListPage() {
  return (
    <ListLayout
      title="Consult Instructor Booking"
      subtitle="Here's a list of all the consult instructor bookings."
    >
      <ConsultInstructorBookingTable />
    </ListLayout>
  );
}
