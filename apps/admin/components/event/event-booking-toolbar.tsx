"use client";

import React from "react";
import { Table } from "@tanstack/react-table";

import { DataTableViewOptions } from "@/components/shared/data-table-view-options";
import { EventBookingTableEventFilter } from "@/components/event/event-booking-table-event-filter";
import { EventBookingTableTicketTypeFilter } from "@/components/event/event-booking-table-ticket-type-filter";
import { EventBookingTableFiscalYearFilter } from "@/components/event/event-booking-table-fiscal-year-filter";
import { EventBookingExportButton } from "@/components/event/event-booking-export-button";

import { eventBookingColumnHeaderMaps } from "@/constants/event/event-booking-column-headers";

interface EventBookingTableToolbarProps<TData> {
  table: Table<TData>;
  children: React.ReactNode;
  onExport?: (eventId?: string | number) => void;
  fiscalYearFilter: string;
  onFiscalYearFilterChange: (value: string) => void;
}

export function EventBookingTableToolbar<TData>({
  table,
  children,
  onExport,
  fiscalYearFilter,
  onFiscalYearFilterChange,
}: EventBookingTableToolbarProps<TData>) {
  const selectedEventId = table
    .getColumn("eventId")
    ?.getFilterValue() as string | number | undefined;

  return (
    <div className="flex gap-2 items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        {children}
        <EventBookingTableEventFilter column={table.getColumn("eventId")} />
        <EventBookingTableTicketTypeFilter column={table.getColumn("ticketVariant")} />
        <EventBookingTableFiscalYearFilter
          value={fiscalYearFilter}
          onChange={onFiscalYearFilterChange}
        />
        <EventBookingExportButton
          onExport={onExport || (() => {})}
          selectedEventId={selectedEventId}
        />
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
