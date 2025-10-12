import React from "react";

import { EventTicketScanner } from "@/components/event/event-ticket-scanner";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Scan Event Ticket - Admin Panel",
};

export default function EventTicketScanPage() {
  return (
    <main className="w-full h-dvh flex justify-center bg-[#171717]">
      <EventTicketScanner />
    </main>
  );
}
