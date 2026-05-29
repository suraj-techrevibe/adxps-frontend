import React from "react";
import { Metadata } from "next";
import { CreateEventForm } from "@/components/organiser/events/create-event-form";

export const metadata: Metadata = {
  title: "Create Event - Organiser Portal",
};

export default function CreateEventPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-xl font-bold tracking-tight">Create Event</h2>
        <p className="text-sm text-muted-foreground">
          Fill in the details below. Events are saved as drafts until you publish them.
        </p>
      </div>
      <CreateEventForm />
    </div>
  );
}
