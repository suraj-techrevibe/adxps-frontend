"use client";

import { Table } from "@tanstack/react-table";
import { Plus, Search } from "lucide-react";
import Link from "next/link";

import { Input } from "@workspace/ui/components/input";
import { Button } from "@workspace/ui/components/button";
import { DataTableViewOptions } from "@/components/shared/data-table-view-options";
import { FiscalYearFilter } from "@/components/shared/fiscal-year-filter";

interface RoleTableToolbarProps<TData> {
  table: Table<TData>;
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
  fiscalYearFilter?: string[];
  onFiscalYearFilterChange?: (value: string[]) => void;
}

export function RoleTableToolbar<TData>({
  table,
  searchQuery = "",
  onSearchChange,
  fiscalYearFilter = [],
  onFiscalYearFilterChange,
}: RoleTableToolbarProps<TData>) {
  const columnHeaderMaps = new Map([
    ["name", "Role Name"],
    ["description", "Description"],
    ["permissions", "Permissions"],
    ["modules", "Modules"],
    ["isStatic", "Type"],
    ["createdAt", "Created At"],
  ]);

  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search roles..."
            value={searchQuery}
            onChange={(e) => onSearchChange?.(e.target.value)}
            className="pl-8"
          />
        </div>
        <FiscalYearFilter
          value={fiscalYearFilter}
          onChange={onFiscalYearFilterChange || (() => {})}
        />
      </div>

      <div className="flex items-center gap-2">
        <Button asChild size="sm" className="h-8 gap-1">
          <Link href="/roles/create">
            <Plus className="h-4 w-4" />
            <span>Create Role</span>
          </Link>
        </Button>
        <DataTableViewOptions
          table={table}
          columnHeaderMaps={columnHeaderMaps}
        />
      </div>
    </div>
  );
}
