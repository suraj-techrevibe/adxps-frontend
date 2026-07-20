"use client";

import { Table } from "@tanstack/react-table";

import { DataTableViewOptions } from "@/components/shared/data-table-view-options";
import { DataTableFacetedFilter } from "@/components/shared/data-table-faceted-filter";
import { FiscalYearFilter } from "@/components/shared/fiscal-year-filter";

import { siteScopes } from "@/constants/shared/site-scopes";
import { testimonialStatuses } from "@/constants/testimonial/testimonial-statuses";
import { testimonialColumnHeaderMaps } from "@/constants/testimonial/testimonial-column-headers";

interface TestimonialTableToolbarProps<TData> {
  table: Table<TData>;
  fiscalYearFilter?: string[];
  onFiscalYearFilterChange?: (value: string[]) => void;
}

export function TestimonialTableToolbar<TData>({
  table,
  fiscalYearFilter = [],
  onFiscalYearFilterChange,
}: TestimonialTableToolbarProps<TData>) {
  return (
    <div className="flex gap-2 items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        {table.getColumn("status") && (
          <DataTableFacetedFilter
            column={table.getColumn("status")}
            title="Status"
            options={testimonialStatuses}
          />
        )}

        {table.getColumn("siteScopes") && (
          <DataTableFacetedFilter
            column={table.getColumn("siteScopes")}
            title="Site Scopes"
            options={siteScopes}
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
          columnHeaderMaps={testimonialColumnHeaderMaps}
        />
      </div>
    </div>
  );
}
