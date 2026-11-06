"use client";

import React from "react";
import { Table } from "@tanstack/react-table";

import { DataTableViewOptions } from "@/components/shared/data-table-view-options";
import { DataTableFacetedFilter } from "@/components/shared/data-table-faceted-filter";
import { PermissionGate } from "@/components/shared/permission-gate";
import { EventBookingTableEventFilter } from "@/components/event/event-booking-table-event-filter";
import { EventBookingTableTicketTypeFilter } from "@/components/event/event-booking-table-ticket-type-filter";
import { FiscalYearFilter } from "@/components/shared/fiscal-year-filter";
import { EventBookingExportButton } from "@/components/event/event-booking-export-button";

import { eventBookingColumnHeaderMaps } from "@/constants/event/event-booking-column-headers";
import { eventPricingOptions } from "@/constants/event/event-pricing";

interface EventBookingTableToolbarProps<TData> {
  table: Table<TData>;
  children: React.ReactNode;
  onExport?: (eventId?: string | number) => void;
  fiscalYearFilter: string[];
  onFiscalYearFilterChange: (value: string[]) => void;
  hideEventFilter?: boolean;
}

export function EventBookingTableToolbar<TData>({
  table,
  children,
  onExport,
  fiscalYearFilter,
  onFiscalYearFilterChange,
  hideEventFilter = false,
}: EventBookingTableToolbarProps<TData>) {
  const selectedEventId = table
    .getColumn("eventId")
    ?.getFilterValue() as string | number | undefined;

  return (
    <div className="flex gap-2 items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        {children}
        {/* Both filters read the event catalogue, so they need GET_EVENTS. */}
        <PermissionGate permission="GET_EVENTS">
          {!hideEventFilter && (
            <EventBookingTableEventFilter column={table.getColumn("eventId")} />
          )}
          <EventBookingTableTicketTypeFilter
            column={table.getColumn("ticketVariant")}
          />
        </PermissionGate>

        {table.getColumn("isFree") && (
          <DataTableFacetedFilter
            column={table.getColumn("isFree")}
            title="Pricing"
            options={eventPricingOptions}
          />
        )}

        <FiscalYearFilter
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
