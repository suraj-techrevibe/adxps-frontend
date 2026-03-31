import React from "react";
import { Metadata } from "next";
import EventOverviewDashboard from "@/components/event/event-overview-dashboard";
import EventGalleryManager from "@/components/event/event-gallery-manager";

export const metadata: Metadata = {
  title: "Event Overview - Admin Panel",
};

export default function EventOverviewPage() {
  return (
    <main className="p-6 space-y-8">
      <EventOverviewDashboard />
      <EventGalleryManager />
    </main>
  );
}
