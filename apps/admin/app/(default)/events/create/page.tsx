import React from "react";
import { Metadata } from "next";

import { FormLayout } from "@/components/layout/form-layout";
import { EventCreateForm } from "@/components/event/event-create-form";

export const metadata: Metadata = {
  title: "Create Event - Admin Panel",
};

export default function EventCreatePage() {
  return (
    <FormLayout
      title="Create Event"
      subtitle="Fill details to create a new event"
      fallbackRoute="/events"
    >
      <EventCreateForm />
    </FormLayout>
  );
}
