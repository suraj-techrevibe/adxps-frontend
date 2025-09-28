import React from "react";
import { Metadata } from "next";

import { EventDetailAdminView } from "@/components/event/event-detail-admin-view";

export const metadata: Metadata = {
  title: "Event Detail - Admin Panel",
};

export default function AdminEventViewPage() {
  return <EventDetailAdminView />;
}
