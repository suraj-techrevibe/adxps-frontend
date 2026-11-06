import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { ScanQrCodeIcon } from "lucide-react";

import { Button } from "@workspace/ui/components/button";
import { ListLayout } from "@/components/layout/list-layout";
import { EventBookingTable } from "@/components/event/event-booking-table";
import { PermissionGate } from "@/components/shared/permission-gate";

export const metadata: Metadata = {
  title: "Event Bookings - Admin Panel",
};

export default function EventBookingListPage() {
  return (
    <ListLayout
      title="Event Booking"
      subtitle="Here's a list of all the event bookings."
      actionBar={
        <PermissionGate permission="MANAGE_EVENT_BOOKINGS">
          <Link prefetch={false} href="/event-tickets/scan">
            <Button variant="outline" size="default" className="cursor-pointer">
              <ScanQrCodeIcon className="size-4" />
              Scan QR
            </Button>
          </Link>
        </PermissionGate>
      }
    >
      <EventBookingTable />
    </ListLayout>
  );
}
