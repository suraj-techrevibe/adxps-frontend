"use client";

import { Table } from "@tanstack/react-table";

import { DataTableViewOptions } from "@/components/shared/data-table-view-options";
import { TaxExpertBookingTableSearchInput } from "@/components/taxation/tax-expert-booking-table-search-input";

import { taxExpertBookingColumnHeaderMaps } from "@/constants/taxation/tax-expert-booking-column-headers";

interface TaxExpertBookingTableToolbarProps<TData> {
  table: Table<TData>;
}

export function TaxExpertBookingTableToolbar<TData>({
  table,
}: TaxExpertBookingTableToolbarProps<TData>) {
  return (
    <div className="flex gap-2 items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        <TaxExpertBookingTableSearchInput
          column={table.getColumn("referenceNumber")}
        />
      </div>

      <div className="flex items-center gap-2">
        <DataTableViewOptions
          table={table}
          columnHeaderMaps={taxExpertBookingColumnHeaderMaps}
        />
      </div>
    </div>
  );
}
