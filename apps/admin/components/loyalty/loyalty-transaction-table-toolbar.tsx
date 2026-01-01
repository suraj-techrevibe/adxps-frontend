"use client";

import { Table } from "@tanstack/react-table";

import { DataTableViewOptions } from "@/components/shared/data-table-view-options";
import { LoyaltyTransactionTableSearchInput } from "@/components/loyalty/loyalty-transaction-table-search-input";

import { loyaltyTransactionColumnHeaderMaps } from "@/constants/loyalty/loyalty-transaction-column-headers";

interface LoyaltyTransactionTableToolbarProps<TData> {
  table: Table<TData>;
}

export function LoyaltyTransactionTableToolbar<TData>({
  table,
}: LoyaltyTransactionTableToolbarProps<TData>) {
  return (
    <div className="flex gap-2 items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        <LoyaltyTransactionTableSearchInput column={table.getColumn("user")} />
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
