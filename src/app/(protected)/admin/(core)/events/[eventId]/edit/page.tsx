import React from "react";
import { Metadata } from "next";

import { EventEditForm } from "@/components/event/event-edit-form";
import { AdminFormLayout } from "@/components/shared/admin-form-layout";

export const metadata: Metadata = {
  title: "Edit Event - Admin Panel",
};

export default function EventCreatePage() {
  return (
    <AdminFormLayout
      title="Edit Event"
      subtitle="Modify existing details to update event"
      fallbackRoute="/admin/events"
    >
      <EventEditForm />
    </AdminFormLayout>
  );
}
