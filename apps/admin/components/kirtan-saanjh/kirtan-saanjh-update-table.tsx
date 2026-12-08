"use client";

import React from "react";
import {
  ColumnFiltersState,
  PaginationState,
  SortingState,
  VisibilityState,
  getCoreRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";

import { DataTable } from "@/components/shared/data-table";
import { DataTablePagination } from "@/components/shared/data-table-pagination";
import { KirtanSaanjhUpdateTableToolbar } from "@/components/kirtan-saanjh/kirtan-saanjh-update-table-toolbar";
import { kirtanSaanjhUpdateTableColumns } from "@/components/kirtan-saanjh/kirtan-saanjh-update-table-columns";

import { useGetKirtanSaanjhUpdatesQuery } from "@/store/api/kirtan-saanjh-api";

export function KirtanSaanjhUpdateTable() {
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [pagination, setPagination] = React.useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );

  const queryString = React.useMemo(() => {
    const filterParams = columnFilters
      .filter((filter) => filter.value != null && filter.value !== "")
      .flatMap((filter) => {
        const meta =
          (filter as { meta?: { filterKey?: string } }).meta ?? {};
        const key = meta.filterKey ?? filter.id;
        if (Array.isArray(filter.value)) {
          return filter.value.map((v) => `${key}=${encodeURIComponent(v)}`);
        }
        return `${key}=${encodeURIComponent(String(filter.value))}`;
      })
      .join("&");

    const sortingParams = sorting
      .map((sort) => `${sort.id}:${sort.desc ? "desc" : "asc"}`)
      .join(",");

    return [
      `limit=${pagination.pageSize}`,
      `page=${pagination.pageIndex + 1}`,
      filterParams ? `${filterParams}` : "",
      sortingParams ? `sortBy=${sortingParams}` : "",
    ]
      .filter(Boolean)
      .join("&");
  }, [columnFilters, sorting, pagination]);

  const { data: updates, isLoading, isFetching, isError, refetch } =
    useGetKirtanSaanjhUpdatesQuery(queryString);

  const table = useReactTable({
    data: updates?.results ?? [],
    columns: kirtanSaanjhUpdateTableColumns,
    state: {
      sorting,
      columnVisibility,
      columnFilters,
      pagination,
    },
    manualPagination: true,
    manualFiltering: true,
    manualSorting: true,
    rowCount: updates?.totalResults ?? 0,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
  });

  return (
    <div className="space-y-4">
      <KirtanSaanjhUpdateTableToolbar table={table} />
      <DataTable table={table} isLoading={isLoading} isFetching={isFetching} error={isError} onRetry={refetch} />
      <DataTablePagination table={table} />
    </div>
  );
}
