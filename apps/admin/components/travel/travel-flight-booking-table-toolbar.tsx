"use client";

import { Table } from "@tanstack/react-table";

import { DataTableViewOptions } from "@/components/shared/data-table-view-options";
import { TravelFlightBookingTableSearchInput } from "@/components/travel/travel-flight-booking-table-search-input";

import { travelFlightBookingColumnHeaderMaps } from "@/constants/travel/travel-flight-booking-column-headers";

interface TravelFlightBookingTableToolbarProps<TData> {
  table: Table<TData>;
}

export function TravelFlightBookingTableToolbar<TData>({
  table,
}: TravelFlightBookingTableToolbarProps<TData>) {
  return (
    <div className="flex gap-2 items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        <TravelFlightBookingTableSearchInput
          column={table.getColumn("referenceNumber")}
        />
      </div>

      <div className="flex items-center gap-2">
        <DataTableViewOptions
          table={table}
          columnHeaderMaps={travelFlightBookingColumnHeaderMaps}
        />
      </div>
    </div>
  );
}
