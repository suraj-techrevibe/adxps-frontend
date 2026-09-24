"use client";

import { Table } from "@tanstack/react-table";

import { DataTableViewOptions } from "@/components/shared/data-table-view-options";
import { DataTableFacetedFilter } from "@/components/shared/data-table-faceted-filter";
import { FiscalYearFilter } from "@/components/shared/fiscal-year-filter";

import { eventStatuses } from "@/constants/event/event-statuses";
import { eventCategories } from "@/constants/event/event-categories";
import { eventPricingOptions } from "@/constants/event/event-pricing";
import { eventExternalOptions } from "@/constants/event/event-external";
import { eventColumnHeaderMaps } from "@/constants/event/event-column-headers";

interface EventTableToolbarProps<TData> {
  table: Table<TData>;
  fiscalYearFilter?: string[];
  onFiscalYearFilterChange?: (value: string[]) => void;
}

export function EventTableToolbar<TData>({
  table,
  fiscalYearFilter = [],
  onFiscalYearFilterChange,
}: EventTableToolbarProps<TData>) {
  return (
    <div className="flex gap-2 items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        {table.getColumn("categories") && (
          <DataTableFacetedFilter
            column={table.getColumn("categories")}
            title="Category"
            options={eventCategories}
          />
        )}

        {table.getColumn("status") && (
          <DataTableFacetedFilter
            column={table.getColumn("status")}
            title="Status"
            options={eventStatuses}
          />
        )}

        {table.getColumn("isFree") && (
          <DataTableFacetedFilter
            column={table.getColumn("isFree")}
            title="Pricing"
            options={eventPricingOptions}
          />
        )}

        {table.getColumn("isExternalEvent") && (
          <DataTableFacetedFilter
            column={table.getColumn("isExternalEvent")}
            title="External"
            options={eventExternalOptions}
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
          columnHeaderMaps={eventColumnHeaderMaps}
        />
      </div>
    </div>
  );
}
