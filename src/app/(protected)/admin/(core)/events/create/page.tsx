import React from "react";
import { Metadata } from "next";

import { EventCreateForm } from "@/components/event/event-create-form";
import { AdminFormLayout } from "@/components/shared/admin-form-layout";

export const metadata: Metadata = {
  title: "Create Event - Admin Panel",
};

export default function EventCreatePage() {
  return (
    <AdminFormLayout
      title="Create Event"
      subtitle="Fill details to create a new event"
      fallbackRoute="/admin/events"
    >
      <EventCreateForm />
    </AdminFormLayout>
  );
}
