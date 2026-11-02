import React from "react";
import { Metadata } from "next";
import EventOverviewDashboard from "@/components/event/event-overview-dashboard";
import EventGalleryPreviewCard from "@/components/event/event-gallery-preview-card";

export const metadata: Metadata = {
  title: "Event Overview - Admin Panel",
};

export default function EventOverviewPage() {
  return (
    <main className="space-y-6">
      <EventOverviewDashboard />
      <EventGalleryPreviewCard />
    </main>
  );
}
