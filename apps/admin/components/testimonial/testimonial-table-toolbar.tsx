"use client";

import { Table } from "@tanstack/react-table";

import { DataTableViewOptions } from "@/components/shared/data-table-view-options";
import { DataTableFacetedFilter } from "@/components/shared/data-table-faceted-filter";

import { testimonialStatuses } from "@/constants/testimonial/testimonial-statuses";
import { travelFlightDealColumnHeaderrMaps } from "@/constants/travel/travel-flight-deal-column-headers";

interface TestimonialTableToolbarProps<TData> {
  table: Table<TData>;
}

export function TestimonialTableToolbar<TData>({
  table,
}: TestimonialTableToolbarProps<TData>) {
  return (
    <div className="flex gap-2 items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        {table.getColumn("status") && (
          <DataTableFacetedFilter
            column={table.getColumn("status")}
            title="Status"
            options={testimonialStatuses}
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
