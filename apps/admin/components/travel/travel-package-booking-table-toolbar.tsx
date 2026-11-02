"use client";

import { Table } from "@tanstack/react-table";

import { DataTableViewOptions } from "@/components/shared/data-table-view-options";
import { TravelPackageBookingTableSearchInput } from "@/components/travel/travel-package-booking-table-search-input";
import { FiscalYearFilter } from "@/components/shared/fiscal-year-filter";

import { travelPackageBookingColumnHeaderMaps } from "@/constants/travel/travel-package-booking-column-headers";

interface TravelPackageBookingTableToolbarProps<TData> {
  table: Table<TData>;
  fiscalYearFilter?: string[];
  onFiscalYearFilterChange?: (value: string[]) => void;
}

export function TravelPackageBookingTableToolbar<TData>({
  table,
  fiscalYearFilter = [],
  onFiscalYearFilterChange,
}: TravelPackageBookingTableToolbarProps<TData>) {
  return (
    <div className="flex gap-2 items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        <TravelPackageBookingTableSearchInput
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
          columnHeaderMaps={travelPackageBookingColumnHeaderMaps}
        />
      </div>
    </div>
  );
}
