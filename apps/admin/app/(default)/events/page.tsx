import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { PlusIcon } from "lucide-react";

import { Button } from "@workspace/ui/components/button";
import { EventTable } from "@/components/event/event-table";
import { ListLayout } from "@/components/layout/list-layout";

export const metadata: Metadata = {
  title: "Events - Admin Panel",
};

export default function EventListPage() {
  return (
    <ListLayout
      title="Event"
      subtitle="Here's a list of all the events."
      actionBar={
        <Link prefetch={false} href="/events/create">
          <Button variant="outline" size="default" className="cursor-pointer">
            <PlusIcon className="size-4" />
            Create
          </Button>
        </Link>
      }
    >
      <EventTable />
    </ListLayout>
  );
}
