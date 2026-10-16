import React from "react";
import { Metadata } from "next";

import { EventBookingsPage } from "@/components/event/event-bookings-page";

export const metadata: Metadata = {
  title: "Event Bookings - Admin Panel",
};

interface Props {
  params: Promise<{
    eventId: string;
  }>;
}

export default async function EventBookingsListPage({ params }: Props) {
  const { eventId } = await params;

  return <EventBookingsPage eventId={eventId} />;
}
