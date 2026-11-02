import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { PlusIcon } from "lucide-react";

import { Button } from "@workspace/ui/components/button";
import { ListLayout } from "@/components/organiser/shared/list-layout";
import { MyEventsTable } from "@/components/organiser/events/my-events-table";

export const metadata: Metadata = {
  title: "My Events - Organiser Portal",
};

export default function MyEventsPage() {
  return (
    <ListLayout
      title="My Events"
      subtitle="All events you have created."
      actionBar={
        <Link prefetch={false} href="/organiser/my-events/create">
          <Button variant="outline" size="default" className="cursor-pointer">
            <PlusIcon className="size-4" />
            Create Event
          </Button>
        </Link>
      }
    >
      <MyEventsTable />
    </ListLayout>
  );
}
