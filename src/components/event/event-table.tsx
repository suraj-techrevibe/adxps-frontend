"use client";

import React from "react";
import {
  PaginationState,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from "@tanstack/react-table";

import { DataTable } from "@/components/ui/data-table";
import { useGetEventsQuery } from "@/store/api/eventApi";
import { eventTableColumns } from "@/components/event/event-table-columns";
import { DataTablePagination } from "@/components/ui/data-table-pagination";

export function EventTable() {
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
    },
    manualPagination: true,
    rowCount: events?.totalResults ?? 0,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  return (
    <div className="space-y-4">
      <DataTable table={table} isLoading={isLoading} />
      <DataTablePagination table={table} />
    </div>
  );
}
