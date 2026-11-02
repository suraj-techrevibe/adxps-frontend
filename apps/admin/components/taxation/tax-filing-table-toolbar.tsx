"use client";

import { Table } from "@tanstack/react-table";

import { DataTableViewOptions } from "@/components/shared/data-table-view-options";
import { TaxFilingTableSearchInput } from "@/components/taxation/tax-filing-table-search-input";
import { FiscalYearFilter } from "@/components/shared/fiscal-year-filter";

import { taxFilingColumnHeaderMaps } from "@/constants/taxation/tax-filing-column-headers";

interface TaxFilingTableToolbarProps<TData> {
  table: Table<TData>;
  fiscalYearFilter?: string[];
  onFiscalYearFilterChange?: (value: string[]) => void;
}

export function TaxFilingTableToolbar<TData>({
  table,
  fiscalYearFilter = [],
  onFiscalYearFilterChange,
}: TaxFilingTableToolbarProps<TData>) {
  return (
    <div className="flex gap-2 items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        <TaxFilingTableSearchInput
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
          columnHeaderMaps={taxFilingColumnHeaderMaps}
        />
      </div>
    </div>
  );
}
