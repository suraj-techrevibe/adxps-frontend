"use client";

import React from "react";
import { Table } from "@tanstack/react-table";

import { DataTableViewOptions } from "@/components/shared/data-table-view-options";
import { EventBookingTableSearchInput } from "@/components/event/event-booking-table-search-input";
import { EventBookingTableEventFilter } from "@/components/event/event-booking-table-event-filter";

import { eventBookingColumnHeaderMaps } from "@/constants/event/event-booking-column-headers";

interface EventBookingTableToolbarProps<TData> {
  table: Table<TData>;
  children: React.ReactNode;
}

export function EventBookingTableToolbar<TData>({
  table,
  children,
}: EventBookingTableToolbarProps<TData>) {
  return (
    <div className="flex gap-2 items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        {children}
        <EventBookingTableEventFilter column={table.getColumn("eventId")} />
      </div>

      <div className="flex items-center gap-2">
        <DataTableViewOptions
          table={table}
          columnHeaderMaps={eventBookingColumnHeaderMaps}
        />
      </div>
    </div>
  );
}
