"use client";

import { Table } from "@tanstack/react-table";
import { Search } from "lucide-react";
import { Input } from "@workspace/ui/components/input";

import { DataTableViewOptions } from "@/components/shared/data-table-view-options";
import { DataTableFacetedFilter } from "@/components/shared/data-table-faceted-filter";
import { FiscalYearFilter } from "@/components/shared/fiscal-year-filter";

import { kirtanSaanjhWorkflowStatuses } from "@/constants/kirtan-saanjh/kirtan-saanjh-statuses";
import { kirtanSaanjhColumnHeaderMaps } from "@/constants/kirtan-saanjh/kirtan-saanjh-column-headers";

interface KirtanSaanjhVolunteerTableToolbarProps<TData> {
  table: Table<TData>;
  searchQuery?: string;
  onSearchChange?: (value: string) => void;
  fiscalYearFilter?: string[];
  onFiscalYearFilterChange?: (value: string[]) => void;
}

export function KirtanSaanjhVolunteerTableToolbar<TData>({
  table,
  searchQuery = "",
  onSearchChange,
  fiscalYearFilter = [],
  onFiscalYearFilterChange,
}: KirtanSaanjhVolunteerTableToolbarProps<TData>) {
  return (
    <div className="flex gap-2 items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search volunteers..." value={searchQuery} onChange={(event) => onSearchChange?.(event.target.value)} className="pl-8" />
        </div>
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
