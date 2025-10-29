"use client";

import { Table } from "@tanstack/react-table";

import { DataTableViewOptions } from "@/components/shared/data-table-view-options";
import { DataTableFacetedFilter } from "@/components/shared/data-table-faceted-filter";

import { eventStatuses } from "@/constants/event/event-statuses";
import { eventCategories } from "@/constants/event/event-categories";
import { eventColumnHeaderrMaps } from "@/constants/event/event-column-headers";

interface EventTableToolbarProps<TData> {
  table: Table<TData>;
}

export function EventTableToolbar<TData>({
  table,
}: EventTableToolbarProps<TData>) {
  return (
    <div className="flex gap-2 items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        {table.getColumn("categories") && (
          <DataTableFacetedFilter
            column={table.getColumn("categories")}
            title="Category"
            options={eventCategories}
          />
        )}

        {table.getColumn("status") && (
          <DataTableFacetedFilter
            column={table.getColumn("status")}
            title="Status"
            options={eventStatuses}
          />
        )}
      </div>

      <div className="flex items-center gap-2">
        <DataTableViewOptions
          table={table}
          columnHeaderMaps={eventColumnHeaderrMaps}
        />
      </div>
    </div>
  );
}
