import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { PlusCircleIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { TravelFlightDealTable } from "@/components/travel/travel-flight-deal-table";

export const metadata: Metadata = {
  title: "Flight Deals - Admin Panel",
};

export default function FligtDealListPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold tracking-tight">Flight Deals</h2>
          <p className="text-sm text-muted-foreground hidden sm:inline-block">
            Here's a list of all the flight deals.
          </p>
        </div>

        <Link prefetch={false} href="/admin/flight-deals/create">
          <Button variant="outline" size="default">
            <PlusCircleIcon className="size-4" />
            Create
          </Button>
        </Link>
      </div>

      <TravelFlightDealTable />
    </div>
  );
}
