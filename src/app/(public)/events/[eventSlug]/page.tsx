import React from "react";

import { getPublicEventBySlug } from "@/services/event-service";
import { EventDetailView } from "@/components/event/event-detail-view";
import { Metadata } from "next";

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
    description: eventInfo.description,
  };
}

export default async function EventDetailPage({
  params,
}: EventDetailPageProps) {
  const { eventSlug } = await params;
  const eventInfo = await getPublicEventBySlug(eventSlug);

  if (!eventInfo) {
    return null;
  }

  return <EventDetailView eventInfo={eventInfo} />;
}
