"use client";

import { Table } from "@tanstack/react-table";
import { Search } from "lucide-react";

import { Input } from "@workspace/ui/components/input";
import { userRoles } from "@/constants/user/user-roles";
import { userColumnHeaderMaps } from "@/constants/user/user-column-headers";

import { DataTableViewOptions } from "@/components/shared/data-table-view-options";
import { DataTableFacetedFilter } from "@/components/shared/data-table-faceted-filter";
import { FiscalYearFilter } from "@/components/shared/fiscal-year-filter";

interface UserTableToolbarProps<TData> {
  table: Table<TData>;
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
  fiscalYearFilter?: string[];
  onFiscalYearFilterChange?: (value: string[]) => void;
}

export function UserTableToolbar<TData>({
  table,
  searchQuery = "",
  onSearchChange,
  fiscalYearFilter = [],
  onFiscalYearFilterChange,
}: UserTableToolbarProps<TData>) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search users..."
            value={searchQuery}
            onChange={(e) => onSearchChange?.(e.target.value)}
            className="pl-8"
          />
        </div>
        {table.getColumn("role") && (
          <DataTableFacetedFilter
            column={table.getColumn("role")}
            title="Role"
            options={userRoles}
          />
        )}
        {table.getColumn("isEmailVerified") && (
          <DataTableFacetedFilter
            column={table.getColumn("isEmailVerified")}
            title="Email Verified"
            options={[
              { label: "Verified", value: "true" },
              { label: "Unverified", value: "false" },
            ]}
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
          columnHeaderMaps={userColumnHeaderMaps}
        />
      </div>
    </div>
  );
}
