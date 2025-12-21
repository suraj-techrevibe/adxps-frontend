"use client";

import { Table } from "@tanstack/react-table";

import { DataTableViewOptions } from "@/components/shared/data-table-view-options";
import { ConsultInstructorBookingTableSearchInput } from "@/components/consult/consult-instructor-booking-table-search-input";

import { consultInstructorBookingColumnHeaderMaps } from "@/constants/consult/consult-instructor-booking-column-headers";

interface ConsultInstructorBookingTableToolbarProps<TData> {
  table: Table<TData>;
}

export function ConsultInstructorBookingTableToolbar<TData>({
  table,
}: ConsultInstructorBookingTableToolbarProps<TData>) {
  return (
    <div className="flex gap-2 items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        <ConsultInstructorBookingTableSearchInput
          column={table.getColumn("referenceNumber")}
        />
      </div>

      <div className="flex items-center gap-2">
        <DataTableViewOptions
          table={table}
          columnHeaderMaps={consultInstructorBookingColumnHeaderMaps}
        />
      </div>
    </div>
  );
}
