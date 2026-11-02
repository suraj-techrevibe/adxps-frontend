"use client";

import { Table } from "@tanstack/react-table";

import { DataTableViewOptions } from "@/components/shared/data-table-view-options";
import { TravelFlightBookingTableSearchInput } from "@/components/travel/travel-flight-booking-table-search-input";
import { FiscalYearFilter } from "@/components/shared/fiscal-year-filter";

import { travelFlightBookingColumnHeaderMaps } from "@/constants/travel/travel-flight-booking-column-headers";

interface TravelFlightBookingTableToolbarProps<TData> {
  table: Table<TData>;
  fiscalYearFilter?: string[];
  onFiscalYearFilterChange?: (value: string[]) => void;
}

export function TravelFlightBookingTableToolbar<TData>({
  table,
  fiscalYearFilter = [],
  onFiscalYearFilterChange,
}: TravelFlightBookingTableToolbarProps<TData>) {
  return (
    <div className="flex gap-2 items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        <TravelFlightBookingTableSearchInput
          column={table.getColumn("referenceNumber")}
        />
        <FiscalYearFilter
          value={fiscalYearFilter}
          onChange={onFiscalYearFilterChange || (() => {})}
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
