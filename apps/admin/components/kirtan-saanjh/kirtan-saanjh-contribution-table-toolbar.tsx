"use client";

import { Table } from "@tanstack/react-table";

import { DataTableViewOptions } from "@/components/shared/data-table-view-options";
import { DataTableFacetedFilter } from "@/components/shared/data-table-faceted-filter";
import { FiscalYearFilter } from "@/components/shared/fiscal-year-filter";

import { kirtanSaanjhPaymentStatuses } from "@/constants/kirtan-saanjh/kirtan-saanjh-statuses";
import { kirtanSaanjhColumnHeaderMaps } from "@/constants/kirtan-saanjh/kirtan-saanjh-column-headers";

interface KirtanSaanjhContributionTableToolbarProps<TData> {
  table: Table<TData>;
  fiscalYearFilter?: string[];
  onFiscalYearFilterChange?: (value: string[]) => void;
}

export function KirtanSaanjhContributionTableToolbar<TData>({
  table,
  fiscalYearFilter = [],
  onFiscalYearFilterChange,
}: KirtanSaanjhContributionTableToolbarProps<TData>) {
  return (
    <div className="flex gap-2 items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        {table.getColumn("payment") && (
          <DataTableFacetedFilter
            column={table.getColumn("payment")}
            title="Payment"
            options={kirtanSaanjhPaymentStatuses}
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
          columnHeaderMaps={kirtanSaanjhColumnHeaderMaps}
        />
      </div>
    </div>
  );
}
