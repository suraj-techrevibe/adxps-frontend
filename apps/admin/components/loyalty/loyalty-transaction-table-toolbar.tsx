"use client";

import { Table } from "@tanstack/react-table";

import { DataTableViewOptions } from "@/components/shared/data-table-view-options";
import { LoyaltyTransactionTableSearchInput } from "@/components/loyalty/loyalty-transaction-table-search-input";
import { FiscalYearFilter } from "@/components/shared/fiscal-year-filter";

import { loyaltyTransactionColumnHeaderMaps } from "@/constants/loyalty/loyalty-transaction-column-headers";

interface LoyaltyTransactionTableToolbarProps<TData> {
  table: Table<TData>;
  fiscalYearFilter?: string[];
  onFiscalYearFilterChange?: (value: string[]) => void;
}

export function LoyaltyTransactionTableToolbar<TData>({
  table,
  fiscalYearFilter = [],
  onFiscalYearFilterChange,
}: LoyaltyTransactionTableToolbarProps<TData>) {
  return (
    <div className="flex gap-2 items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        <LoyaltyTransactionTableSearchInput column={table.getColumn("user")} />
        <FiscalYearFilter
          value={fiscalYearFilter}
          onChange={onFiscalYearFilterChange || (() => {})}
        />
      </div>

      <div className="flex items-center gap-2">
        <DataTableViewOptions
          table={table}
          columnHeaderMaps={loyaltyTransactionColumnHeaderMaps}
        />
      </div>
    </div>
  );
}
