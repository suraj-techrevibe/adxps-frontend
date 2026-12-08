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
import { KirtanSaanjhContributionTableToolbar } from "@/components/kirtan-saanjh/kirtan-saanjh-contribution-table-toolbar";
import { kirtanSaanjhContributionTableColumns } from "@/components/kirtan-saanjh/kirtan-saanjh-contribution-table-columns";

import { getDefaultFiscalYear } from "@/components/shared/fiscal-year-filter";
import { useGetKirtanSaanjhDonationsQuery } from "@/store/api/kirtan-saanjh-api";

export function KirtanSaanjhContributionTable() {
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
  const [fiscalYearFilter, setFiscalYearFilter] = React.useState<string[]>([
    getDefaultFiscalYear()
  ]);

  const handleFiscalYearFilterChange = React.useCallback((value: string[]) => {
    setFiscalYearFilter(value);
    setPagination((prev) => ({ ...prev, pageIndex: 0 }));
  }, []);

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

    const resolvedQueryString = [
      `limit=${pagination.pageSize}`,
      `page=${pagination.pageIndex + 1}`,
      filterParams ? `${filterParams}` : "",
      sortingParams ? `sortBy=${sortingParams}` : "",
      fiscalYearFilter.length > 0
        ? fiscalYearFilter.map(fy => `fiscalYear=${encodeURIComponent(fy)}`).join("&")
        : "",
    ]
      .filter(Boolean)
      .join("&");

    return resolvedQueryString;
  }, [columnFilters, sorting, pagination, fiscalYearFilter]);

  const { data: donations, isLoading, isFetching, isError, refetch } =
    useGetKirtanSaanjhDonationsQuery(queryString);

  const table = useReactTable({
    data: donations?.results ?? [],
    columns: kirtanSaanjhContributionTableColumns,
    state: {
      sorting,
      columnVisibility,
      columnFilters,
      pagination,
    },
    manualPagination: true,
    manualFiltering: true,
    manualSorting: true,
    rowCount: donations?.totalResults ?? 0,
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
      <KirtanSaanjhContributionTableToolbar
        table={table}
        fiscalYearFilter={fiscalYearFilter}
        onFiscalYearFilterChange={handleFiscalYearFilterChange}
      />
      <DataTable table={table} isLoading={isLoading} isFetching={isFetching} error={isError} onRetry={refetch} />
      <DataTablePagination table={table} />
    </div>
  );
}
