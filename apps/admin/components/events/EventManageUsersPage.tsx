"use client";

import React from "react";
import { format } from "date-fns";

import { EventUserManagement } from "./EventUserManagement";
import { useGetEventByIdQuery } from "@/store/api/event-api";
import { Badge } from "@workspace/ui/components/badge";
import { Loader2Icon } from "lucide-react";

interface EventManageUsersPageProps {
  eventId: string;
}

export function EventManageUsersPage({ eventId }: EventManageUsersPageProps) {
  const { data: event, isLoading } = useGetEventByIdQuery(eventId);

  if (isLoading) {
    return (
      <div className="container mx-auto py-6 flex justify-center items-center">
        <Loader2Icon className="size-8 animate-spin" />
      </div>
    );
  }

  if (!event) {
    return (
      <div className="container mx-auto py-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground">Event Not Found</h1>
          <p className="text-muted-foreground mt-2">The event you are looking for does not exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Manage Event Users</h1>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span className="font-medium">Event:</span>
          <span className="font-semibold">{event.title}</span>
          <Badge variant="outline">{event.status}</Badge>
          {event.isFeatured && <Badge variant="secondary">Featured</Badge>}
          {event.isFree ? (
            <Badge variant="default">Free</Badge>
          ) : (
            <Badge variant="outline">Paid</Badge>
          )}
        </div>
        <div className="mt-2 text-sm text-muted-foreground">
          <span className="font-medium">Venue:</span> {event.venue.name}
        </div>
        <div className="mt-1 text-sm text-muted-foreground">
          <span className="font-medium">Date:</span>{" "}
          {event.schedule.occurrences.length > 0 ? (
            format(new Date(event.schedule.occurrences[0]!.start), "PPp")
          ) : (
            "No date set"
          )}
        </div>
      </div>
      <EventUserManagement eventId={eventId} />
    </div>
  );
}