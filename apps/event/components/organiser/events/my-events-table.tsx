"use client";

import React from "react";
import {
  ColumnFiltersState,
  PaginationState,
  SortingState,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";

import { DataTable } from "@/components/organiser/shared/data-table";
import { DataTablePagination } from "@/components/organiser/shared/data-table-pagination";
import { myEventsColumns } from "@/components/organiser/events/my-events-table-columns";
import { useGetMyEventsQuery } from "@/store/api/eventApi";

export function MyEventsTable() {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
  const [pagination, setPagination] = React.useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  const queryString = React.useMemo(() => {
    const parts = [
      `limit=${pagination.pageSize}`,
      `page=${pagination.pageIndex + 1}`,
    ];
    return parts.join("&");
  }, [pagination]);

  const { data, isLoading } = useGetMyEventsQuery(queryString);

  const table = useReactTable({
    data: data?.results ?? [],
    columns: myEventsColumns,
    state: { sorting, pagination, columnFilters },
    manualPagination: true,
    rowCount: data?.totalResults ?? 0,
    onSortingChange: setSorting,
    onPaginationChange: setPagination,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <div className="space-y-4">
      <DataTable table={table} isLoading={isLoading} />
      <DataTablePagination table={table} />
    </div>
  );
}
