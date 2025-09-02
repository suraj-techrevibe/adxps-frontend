import React from "react";
import { Metadata } from "next";

import { EventTable } from "@/components/event/event-table";
import { AdminListLayout } from "@/components/shared/admin-list-layout";

export const metadata: Metadata = {
  title: "Events - Admin Panel",
};

export default function EventListPage() {
  return (
    <AdminListLayout
      title="Event"
      subtitle="Here's a list of all the events."
      createPagePathname="/admin/events/create"
    >
      <EventTable />
    </AdminListLayout>
  );
}
