import React from "react";
import { Metadata } from "next";
import { CloudAlertIcon } from "lucide-react";

import { getPublicEventBySlug } from "@/services/event-service";
import { EventDetailPublicView } from "@/components/event/event-detail-public-view";

type EventDetailPageProps = {
  params: Promise<{
    eventSlug: string;
  }>;
};

export async function generateMetadata({
  params,
}: EventDetailPageProps): Promise<Metadata> {
  const { eventSlug } = await params;

  const eventInfo = await getPublicEventBySlug(eventSlug);

  if (!eventInfo) {
    return {
      title: "Not Found - AD Events",
    };
  }

  return {
    title: `${eventInfo.title} - AD Events`,
    description: eventInfo.description.replace(/<[^>]*>/g, ""),
  };
}

export default async function EventDetailPage({
  params,
}: EventDetailPageProps) {
  const { eventSlug } = await params;
  const eventInfo = await getPublicEventBySlug(eventSlug);

  if (!eventInfo) {
    return (
      <div className="flex flex-col gap-3 items-center justify-center py-12 min-h-[70dvh]">
        <CloudAlertIcon className="size-12" />

        <div className="text-center">
          <h3 className="font-bold text-xl">Unable to display event details</h3>
          <p className="text-sm text-muted-foreground max-w-xl">
            The requested event details are currently unavailable. Please check
            again later or contact support if you believe this is an error.
          </p>
        </div>
      </div>
    );
  }

  return <EventDetailPublicView eventInfo={eventInfo} />;
}
