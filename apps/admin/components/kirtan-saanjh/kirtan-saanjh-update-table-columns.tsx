"use client";

import React from "react";
import { createColumnHelper } from "@tanstack/react-table";

import { Badge } from "@workspace/ui/components/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu";
import { Spinner } from "@workspace/ui/components/spinner";
import { toast } from "@workspace/ui/components/sonner";
import { DataTableColumnHeader } from "@/components/shared/data-table-column-header";
import { KirtanSaanjhUpdateTableRowActions } from "@/components/kirtan-saanjh/kirtan-saanjh-update-table-row-actions";
import { cn } from "@workspace/ui/lib/utils";
import { KirtanSaanjhUpdate, KirtanSaanjhUpdateStatusEnum } from "@workspace/types/kirtan-saanjh";
import { kirtanSaanjhUpdateStatuses } from "@/constants/kirtan-saanjh/kirtan-saanjh-statuses";
import { kirtanSaanjhColumnHeaderMaps } from "@/constants/kirtan-saanjh/kirtan-saanjh-column-headers";
import { useUpdateKirtanSaanjhUpdateMutation } from "@/store/api/kirtan-saanjh-api";

const columnHelper = createColumnHelper<KirtanSaanjhUpdate>();

function StatusCell({ update }: { update: KirtanSaanjhUpdate }) {
  const [updateUpdate, { isLoading }] = useUpdateKirtanSaanjhUpdateMutation();

  const currentStatus = update.status;
  const statusOption = kirtanSaanjhUpdateStatuses.find(
    (s) => s.value === currentStatus
  );

  async function handleStatusChange(status: KirtanSaanjhUpdateStatusEnum) {
    try {
      await updateUpdate({ id: update.id, body: { status } }).unwrap();
      toast.success("Update status updated");
    } catch (error: unknown) {
      const message =
        typeof error === "object" && error !== null && "data" in error
          ? (error as { data: { message: string } }).data?.message
          : "Failed to update status";
      toast.error(message);
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild disabled={isLoading}>
        <span>
          <Badge
            variant="outline"
            className={cn(statusOption?.className, "cursor-pointer")}
          >
            {isLoading ? <Spinner className="size-3" /> : statusOption?.label}
          </Badge>
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-36">
        {kirtanSaanjhUpdateStatuses.map((s) => (
          <DropdownMenuItem
            key={s.value}
            onClick={() => handleStatusChange(s.value)}
          >
            {s.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export const kirtanSaanjhUpdateTableColumns = [
  columnHelper.accessor("id", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={kirtanSaanjhColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      const { pageIndex, pageSize } = info.table.getState().pagination;
      const rowIndex = pageIndex * pageSize + info.row.index + 1;
      return (
        <div className="max-w-14">{rowIndex.toString().padStart(2, "0")}</div>
      );
    },
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("title", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={kirtanSaanjhColumnHeaderMaps}
      />
    ),
    cell: (info) => (
      <p className="text-wrap line-clamp-2 max-w-48">{info.getValue()}</p>
    ),
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("tag", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={kirtanSaanjhColumnHeaderMaps}
      />
    ),
    cell: (info) => <p className="text-sm">{info.getValue() || "-"}</p>,
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("status", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={kirtanSaanjhColumnHeaderMaps}
      />
    ),
    cell: (info) => <StatusCell update={info.row.original} />,
    enableSorting: false,
    enableHiding: true,
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
    meta: {
      filterKey: "status",
    },
  }),

  columnHelper.accessor("order", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={kirtanSaanjhColumnHeaderMaps}
      />
    ),
    cell: (info) => <p>{info.getValue()}</p>,
    enableSorting: true,
    enableHiding: true,
  }),

  columnHelper.accessor("createdAt", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={kirtanSaanjhColumnHeaderMaps}
      />
    ),
    cell: (info) => (
      <p className="text-wrap line-clamp-2">
        {new Date(info.getValue()).toLocaleDateString()}
      </p>
    ),
    enableSorting: true,
    enableHiding: true,
  }),

  columnHelper.display({
    id: "actions",
    cell: (info) => <KirtanSaanjhUpdateTableRowActions row={info.row} />,
    enableSorting: false,
    enableHiding: false,
  }),
];
