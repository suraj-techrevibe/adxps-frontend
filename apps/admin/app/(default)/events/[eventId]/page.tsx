import React from "react";
import { Metadata } from "next";

import { EventDetailView } from "@/components/event/event-detail-view";

export const metadata: Metadata = {
  title: "Event Detail - Admin Panel",
};

export default function EventViewPage() {
  return <EventDetailView />;
}
