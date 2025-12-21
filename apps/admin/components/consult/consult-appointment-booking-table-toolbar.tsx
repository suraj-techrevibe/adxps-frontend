"use client";

import { Table } from "@tanstack/react-table";

import { DataTableViewOptions } from "@/components/shared/data-table-view-options";
import { ConsultAppointmentBookingTableSearchInput } from "@/components/consult/consult-appointment-booking-table-search-input";

import { consultAppointmentBookingColumnHeaderMaps } from "@/constants/consult/consult-appointment-booking-column-headers";

interface ConsultAppointmentBookingTableToolbarProps<TData> {
  table: Table<TData>;
}

export function ConsultAppointmentBookingTableToolbar<TData>({
  table,
}: ConsultAppointmentBookingTableToolbarProps<TData>) {
  return (
    <div className="flex gap-2 items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        <ConsultAppointmentBookingTableSearchInput
          column={table.getColumn("referenceNumber")}
        />
      </div>

      <div className="flex items-center gap-2">
        <DataTableViewOptions
          table={table}
          columnHeaderMaps={consultAppointmentBookingColumnHeaderMaps}
        />
      </div>
    </div>
  );
}
