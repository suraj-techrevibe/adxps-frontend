import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { PlusIcon } from "lucide-react";

import { Button } from "@workspace/ui/components/button";
import { ListLayout } from "@/components/layout/list-layout";
import { TravelFlightDealTable } from "@/components/travel/travel-flight-deal-table";

export const metadata: Metadata = {
  title: "Flight Deals - Admin Panel",
};

export default function TravelFlightDealListPage() {
  return (
    <ListLayout
      title="Flight Deal"
      subtitle="Here's a list of all the flight deals."
      actionBar={
        <Link prefetch={false} href="/travel-flight-deals/create">
          <Button variant="outline" size="default" className="cursor-pointer">
            <PlusIcon className="size-4" />
            Create
          </Button>
        </Link>
      }
    >
      <TravelFlightDealTable />
    </ListLayout>
  );
}
