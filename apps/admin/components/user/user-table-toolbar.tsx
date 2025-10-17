"use client";

import { Table } from "@tanstack/react-table";

import { userRoles } from "@/constants/user/user-roles";
import { userColumnHeaderMaps } from "@/constants/user/user-column-headers";

import { DataTableViewOptions } from "@/components/shared/data-table-view-options";
import { DataTableFacetedFilter } from "@/components/shared/data-table-faceted-filter";

interface UserTableToolbarProps<TData> {
  table: Table<TData>;
}

export function UserTableToolbar<TData>({
  table,
}: UserTableToolbarProps<TData>) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        {table.getColumn("role") && (
          <DataTableFacetedFilter
            column={table.getColumn("role")}
            title="Role"
            options={userRoles}
          />
        )}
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
