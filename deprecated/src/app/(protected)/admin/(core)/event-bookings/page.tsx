import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { ScanQrCodeIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { AdminListLayout } from "@/components/shared/admin-list-layout";
import { EventBookingTable } from "@/components/event/event-booking-table";

export const metadata: Metadata = {
  title: "Event Bookings - Admin Panel",
};

export default function EventListPage() {
  return (
    <AdminListLayout
      title="Event Booking"
      subtitle="Here's a list of all the event bookings."
      actionBar={
        <Link prefetch={false} href="/admin/event-tickets/scan">
          <Button variant="outline" size="default" className="cursor-pointer">
            <ScanQrCodeIcon className="size-4" />
            Scan QR
          </Button>
        </Link>
      }
    >
      <EventBookingTable />
    </AdminListLayout>
  );
}
