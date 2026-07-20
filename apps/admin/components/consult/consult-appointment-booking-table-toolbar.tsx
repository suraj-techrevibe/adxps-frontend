"use client";

import { Table } from "@tanstack/react-table";

import { DataTableViewOptions } from "@/components/shared/data-table-view-options";
import { ConsultAppointmentBookingTableSearchInput } from "@/components/consult/consult-appointment-booking-table-search-input";
import { FiscalYearFilter } from "@/components/shared/fiscal-year-filter";

import { consultAppointmentBookingColumnHeaderMaps } from "@/constants/consult/consult-appointment-booking-column-headers";

interface ConsultAppointmentBookingTableToolbarProps<TData> {
  table: Table<TData>;
  fiscalYearFilter?: string[];
  onFiscalYearFilterChange?: (value: string[]) => void;
}

export function ConsultAppointmentBookingTableToolbar<TData>({
  table,
  fiscalYearFilter = [],
  onFiscalYearFilterChange,
}: ConsultAppointmentBookingTableToolbarProps<TData>) {
  return (
    <div className="flex gap-2 items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        <ConsultAppointmentBookingTableSearchInput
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
          columnHeaderMaps={consultAppointmentBookingColumnHeaderMaps}
        />
      </div>
    </div>
  );
}
