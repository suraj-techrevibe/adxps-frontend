"use client";

import React from "react";
import {
  PaginationState,
  VisibilityState,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from "@tanstack/react-table";

import { DataTable } from "@/components/ui/data-table";
import { useGetEventsQuery } from "@/store/api/eventApi";
import { eventTableColumns } from "@/components/event/event-table-columns";
import { DataTablePagination } from "@/components/ui/data-table-pagination";
import { EventTableToolbar } from "./event-table-toolbar";

export function EventTable() {
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({
      organizer: false,
    });
  const [pagination, setPagination] = React.useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  const queryString = [
    `limit=${pagination.pageSize}`,
    `page=${pagination.pageIndex + 1}`,
  ]
    .filter(Boolean)
    .join("&");

  const { data: events, isLoading } = useGetEventsQuery(queryString);

  const table = useReactTable({
    data: events?.results ?? [],
    columns: eventTableColumns,
    state: {
      pagination,
      columnVisibility,
    },
    manualPagination: true,
    rowCount: events?.totalResults ?? 0,
    onPaginationChange: setPagination,
    onColumnVisibilityChange: setColumnVisibility,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  return (
    <div className="space-y-4">
      <EventTableToolbar table={table} />
      <DataTable table={table} isLoading={isLoading} />
      <DataTablePagination table={table} />
    </div>
  );
}
