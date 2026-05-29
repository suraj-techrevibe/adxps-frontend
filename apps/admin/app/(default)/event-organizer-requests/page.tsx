import React from "react";
import { Metadata } from "next";

import { ListLayout } from "@/components/layout/list-layout";
import { OrganizerRequestTable } from "@/components/event/organizer-request-table";

export const metadata: Metadata = {
  title: "Organiser Requests - Admin Panel",
};

export default function OrganizerRequestListPage() {
  return (
    <ListLayout
      title="Organiser Requests"
      subtitle="Review and approve organiser applications."
    >
      <OrganizerRequestTable />
    </ListLayout>
  );
}
