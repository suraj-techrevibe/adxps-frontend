"use client";

import { Table } from "@tanstack/react-table";

import { DataTableViewOptions } from "@/components/shared/data-table-view-options";
import { DataTableFacetedFilter } from "@/components/shared/data-table-faceted-filter";
import { FiscalYearFilter } from "@/components/shared/fiscal-year-filter";

import { travelTypeOptions } from "@/constants/travel/travel-type-options";
import { ticketCategoryOptions } from "@/constants/travel/ticket-category-options";
import { travelFlightDealColumnHeaderrMaps } from "@/constants/travel/travel-flight-deal-column-headers";

interface TravelFlightDealTableToolbarProps<TData> {
  table: Table<TData>;
  fiscalYearFilter?: string[];
  onFiscalYearFilterChange?: (value: string[]) => void;
}

export function TravelFlightDealTableToolbar<TData>({
  table,
  fiscalYearFilter = [],
  onFiscalYearFilterChange,
}: TravelFlightDealTableToolbarProps<TData>) {
  return (
    <div className="flex gap-2 items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        {table.getColumn("travelType") && (
          <DataTableFacetedFilter
            column={table.getColumn("travelType")}
            title="Travel Type"
            options={travelTypeOptions}
          />
        )}

        {table.getColumn("ticketCategory") && (
          <DataTableFacetedFilter
            column={table.getColumn("ticketCategory")}
            title="Ticket Category"
            options={ticketCategoryOptions}
          />
        )}

        <FiscalYearFilter
          value={fiscalYearFilter}
          onChange={onFiscalYearFilterChange || (() => {})}
        />
      </div>

      <div className="flex items-center gap-2">
        <DataTableViewOptions
          table={table}
          columnHeaderMaps={travelFlightDealColumnHeaderrMaps}
        />
      </div>
    </div>
  );
}
