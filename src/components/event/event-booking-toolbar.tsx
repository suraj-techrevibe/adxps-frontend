"use client";

import React from "react";
import { Table } from "@tanstack/react-table";

import { Input } from "@/components/ui/input";
import { DataTableViewOptions } from "@/components/ui/data-table-view-options";
import { eventBookingColumnHeaderrMaps } from "@/constants/event/event-booking-column-headers";
import { useDebounce } from "@/hooks/use-debounce";

interface EventBookingTableToolbarProps<TData> {
  table: Table<TData>;
}

export function EventBookingTableToolbar<TData>({
  table,
}: EventBookingTableToolbarProps<TData>) {
  const [searchText, setSearchText] = React.useState(
    (table.getColumn("referenceNumber")?.getFilterValue() as string) ?? ""
  );

  const debouncedSearchText = useDebounce(searchText);

  React.useEffect(() => {
    table.getColumn("referenceNumber")?.setFilterValue(debouncedSearchText);
  }, [debouncedSearchText, table]);

  return (
    <div className="flex gap-2 items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        <Input
          placeholder="Search by Id"
          className="w-full sm:w-auto sm:min-w-64"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
      </div>

      <div className="flex items-center gap-2">
        <DataTableViewOptions
          table={table}
          columnHeaderMaps={eventBookingColumnHeaderrMaps}
        />
      </div>
    </div>
  );
}
