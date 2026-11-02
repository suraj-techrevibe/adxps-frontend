"use client";

import Link from "next/link";
import { Table } from "@tanstack/react-table";
import { PlusIcon } from "lucide-react";

import { Button } from "@workspace/ui/components/button";
import { DataTableViewOptions } from "@/components/shared/data-table-view-options";
import { DataTableFacetedFilter } from "@/components/shared/data-table-faceted-filter";

import { kirtanSaanjhUpdateStatuses } from "@/constants/kirtan-saanjh/kirtan-saanjh-statuses";
import { kirtanSaanjhColumnHeaderMaps } from "@/constants/kirtan-saanjh/kirtan-saanjh-column-headers";

interface KirtanSaanjhUpdateTableToolbarProps<TData> {
  table: Table<TData>;
}

export function KirtanSaanjhUpdateTableToolbar<TData>({
  table,
}: KirtanSaanjhUpdateTableToolbarProps<TData>) {
  return (
    <div className="flex gap-2 items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        {table.getColumn("status") && (
          <DataTableFacetedFilter
            column={table.getColumn("status")}
            title="Status"
            options={kirtanSaanjhUpdateStatuses}
          />
        )}
      </div>

      <div className="flex items-center gap-2">
        <Link href="/kirtan-saanjh/updates/new" prefetch={false}>
          <Button variant="default" size="sm">
            <PlusIcon className="h-4 w-4 mr-1" />
            Add Update
          </Button>
        </Link>
        <DataTableViewOptions
          table={table}
          columnHeaderMaps={kirtanSaanjhColumnHeaderMaps}
        />
      </div>
    </div>
  );
}
