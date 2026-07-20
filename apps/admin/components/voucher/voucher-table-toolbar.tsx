"use client";

import { Table } from "@tanstack/react-table";

import { voucherStatuses } from "@/constants/voucher/voucher-statuses";
import { voucherColumnHeaderMaps } from "@/constants/voucher/voucher-column-headers";

import { DataTableViewOptions } from "@/components/shared/data-table-view-options";
import { DataTableFacetedFilter } from "@/components/shared/data-table-faceted-filter";
import { VoucherTableSearchInput } from "@/components/voucher/voucher-table-search-input";
import { FiscalYearFilter } from "@/components/shared/fiscal-year-filter";

interface VoucherTableToolbarProps<TData> {
  table: Table<TData>;
  fiscalYearFilter?: string[];
  onFiscalYearFilterChange?: (value: string[]) => void;
}

export function VoucherTableToolbar<TData>({
  table,
  fiscalYearFilter = [],
  onFiscalYearFilterChange,
}: VoucherTableToolbarProps<TData>) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        <VoucherTableSearchInput column={table.getColumn("code")} />

        {table.getColumn("status") && (
          <DataTableFacetedFilter
            column={table.getColumn("status")}
            title="Status"
            options={voucherStatuses}
          />
        )}

        <FiscalYearFilter
          value={fiscalYearFilter}
          onChange={onFiscalYearFilterChange || (() => {})}
        />
      </div>

      <div className="flex items-center gap-2">
        <DataTableViewOptions
          table={table}
          columnHeaderMaps={voucherColumnHeaderMaps}
        />
      </div>
    </div>
  );
}
