"use client";

import React from "react";
import { Table } from "@tanstack/react-table";

import { DataTableViewOptions } from "@/components/shared/data-table-view-options";
import { EventBookingTableSearchInput } from "@/components/event/event-booking-table-search-input";
import { EventBookingTableEventFilter } from "@/components/event/event-booking-table-event-filter";

import { eventBookingColumnHeaderrMaps } from "@/constants/event/event-booking-column-headers";

interface EventBookingTableToolbarProps<TData> {
  table: Table<TData>;
}

export function EventBookingTableToolbar<TData>({
  table,
}: EventBookingTableToolbarProps<TData>) {
  return (
    <div className="flex gap-2 items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        <EventBookingTableSearchInput
          column={table.getColumn("referenceNumber")}
        />
        <EventBookingTableEventFilter column={table.getColumn("eventId")} />
      </div>

      <div className="flex items-center gap-2">
        <DataTableViewOptions
          table={table}
          columnHeaderMaps={eventBookingColumnHeaderrMaps}
        />
      </div>
    </div>
  );
}
