import React from "react";
import { Metadata } from "next";

import { EventEditForm } from "@/components/event/event-edit-form";
import { FormLayout } from "@/components/layout/form-layout";

export const metadata: Metadata = {
  title: "Edit Event - Admin Panel",
};

export default function EventEditPage() {
  return (
    <FormLayout
      title="Edit Event"
      subtitle="Modify existing details to update event"
      fallbackRoute="/events"
    >
      <EventEditForm />
    </FormLayout>
  );
}
