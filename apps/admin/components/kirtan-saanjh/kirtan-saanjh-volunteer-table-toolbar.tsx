"use client";

import { Table } from "@tanstack/react-table";

import { DataTableViewOptions } from "@/components/shared/data-table-view-options";
import { DataTableFacetedFilter } from "@/components/shared/data-table-faceted-filter";
import { FiscalYearFilter } from "@/components/shared/fiscal-year-filter";

import { kirtanSaanjhWorkflowStatuses } from "@/constants/kirtan-saanjh/kirtan-saanjh-statuses";
import { kirtanSaanjhColumnHeaderMaps } from "@/constants/kirtan-saanjh/kirtan-saanjh-column-headers";

interface KirtanSaanjhVolunteerTableToolbarProps<TData> {
  table: Table<TData>;
  fiscalYearFilter?: string[];
  onFiscalYearFilterChange?: (value: string[]) => void;
}

export function KirtanSaanjhVolunteerTableToolbar<TData>({
  table,
  fiscalYearFilter = [],
  onFiscalYearFilterChange,
}: KirtanSaanjhVolunteerTableToolbarProps<TData>) {
  return (
    <div className="flex gap-2 items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        {table.getColumn("workflow") && (
          <DataTableFacetedFilter
            column={table.getColumn("workflow")}
            title="Workflow"
            options={kirtanSaanjhWorkflowStatuses}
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
