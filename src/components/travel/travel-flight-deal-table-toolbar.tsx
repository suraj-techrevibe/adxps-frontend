"use client";

import { Table } from "@tanstack/react-table";

import { travelTypeOptions } from "@/constants/travel/travel-type-options";
import { DataTableViewOptions } from "@/components/ui/data-table-view-options";
import { DataTableFacetedFilter } from "@/components/ui/data-table-faceted-filter";
import { ticketCategoryOptions } from "@/constants/travel/ticket-category-options";
import { travelFlightDealColumnHeaderrMaps } from "@/constants/travel/travel-flight-deal-column-headers";

interface TravelFlightDealTableToolbarProps<TData> {
  table: Table<TData>;
}

export function TravelFlightDealTableToolbar<TData>({
  table,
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
