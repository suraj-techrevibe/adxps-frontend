"use client";

import { Table } from "@tanstack/react-table";

import { DataTableViewOptions } from "@/components/shared/data-table-view-options";
import { TaxFilingTableSearchInput } from "@/components/taxation/tax-filing-table-search-input";

import { taxFilingColumnHeaderMaps } from "@/constants/taxation/tax-filing-column-headers";

interface TaxFilingTableToolbarProps<TData> {
  table: Table<TData>;
}

export function TaxFilingTableToolbar<TData>({
  table,
}: TaxFilingTableToolbarProps<TData>) {
  return (
    <div className="flex gap-2 items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        <TaxFilingTableSearchInput
          column={table.getColumn("referenceNumber")}
        />
      </div>

      <div className="flex items-center gap-2">
        <DataTableViewOptions
          table={table}
          columnHeaderMaps={taxFilingColumnHeaderMaps}
        />
      </div>
    </div>
  );
}
