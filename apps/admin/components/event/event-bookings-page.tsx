"use client";

import React from "react";
import Link from "next/link";
import { ChevronRightIcon } from "lucide-react";

import { Button } from "@workspace/ui/components/button";
import { ViewLayout } from "@/components/layout/view-layout";
import { EventBookingTable } from "@/components/event/event-booking-table";
import { useGetEventByIdQuery } from "@/store/api/event-api";

interface EventBookingsPageProps {
  eventId: string;
}

export function EventBookingsPage({ eventId }: EventBookingsPageProps) {
  const { data: eventInfo } = useGetEventByIdQuery(eventId);

  return (
    <ViewLayout
      title="Event Bookings"
      subtitle={
        eventInfo
          ? `Here's a list of bookings for "${eventInfo.title}".`
          : "Here's a list of bookings for this event."
      }
      fallbackRoute="/events"
      action={
        <Link prefetch={false} href={`/events/${eventId}`}>
          <Button variant="outline" size="default" className="cursor-pointer">
            View Event
            <ChevronRightIcon className="size-4" />
          </Button>
        </Link>
      }
    >
      <EventBookingTable eventId={eventId} />
    </ViewLayout>
  );
}
