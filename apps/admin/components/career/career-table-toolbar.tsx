"use client";

import { Table } from "@tanstack/react-table";

import { DataTableViewOptions } from "@/components/shared/data-table-view-options";
import { DataTableFacetedFilter } from "@/components/shared/data-table-faceted-filter";
import { FiscalYearFilter } from "@/components/shared/fiscal-year-filter";

import { careerStatuses } from "@/constants/career/career-statuses";
import { careerDepartments } from "@/constants/career/career-departments";
import { careerColumnHeaderrMaps } from "@/constants/career/career-column-headers";

interface CareerTableToolbarProps<TData> {
  table: Table<TData>;
  fiscalYearFilter?: string[];
  onFiscalYearFilterChange?: (value: string[]) => void;
}

export function CareerTableToolbar<TData>({
  table,
  fiscalYearFilter = [],
  onFiscalYearFilterChange,
}: CareerTableToolbarProps<TData>) {
  return (
    <div className="flex gap-2 items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        {table.getColumn("department") && (
          <DataTableFacetedFilter
            column={table.getColumn("department")}
            title="Department"
            options={careerDepartments}
          />
        )}

        {table.getColumn("status") && (
          <DataTableFacetedFilter
            column={table.getColumn("status")}
            title="Status"
            options={careerStatuses}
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
          columnHeaderMaps={careerColumnHeaderrMaps}
        />
      </div>
    </div>
  );
}
