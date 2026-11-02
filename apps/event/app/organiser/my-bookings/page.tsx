import React from "react";
import { Metadata } from "next";
import { ListLayout } from "@/components/organiser/shared/list-layout";
import { MyBookingsTable } from "@/components/organiser/bookings/my-bookings-table";

export const metadata: Metadata = {
  title: "My Bookings - Organiser Portal",
};

export default function MyBookingsPage() {
  return (
    <ListLayout
      title="My Bookings"
      subtitle="All bookings across your events."
    >
      <MyBookingsTable />
    </ListLayout>
  );
}
