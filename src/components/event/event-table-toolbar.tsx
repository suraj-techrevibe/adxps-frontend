"use client";

import { Table } from "@tanstack/react-table";

import { DataTableViewOptions } from "@/components/ui/data-table-view-options";
import { eventColumnHeaderrMaps } from "@/constants/event/event-column-headers";

interface EventTableToolbarProps<TData> {
  table: Table<TData>;
}

export function EventTableToolbar<TData>({
  table,
}: EventTableToolbarProps<TData>) {
  return (
    <div className="flex items-center justify-end">
      <div className="flex items-center gap-2">
        <DataTableViewOptions
          table={table}
          columnHeaderMaps={eventColumnHeaderrMaps}
        />
      </div>
    </div>
  );
}
