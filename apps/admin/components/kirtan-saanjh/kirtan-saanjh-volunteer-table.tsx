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
import { KirtanSaanjhVolunteerTableToolbar } from "@/components/kirtan-saanjh/kirtan-saanjh-volunteer-table-toolbar";
import { kirtanSaanjhVolunteerTableColumns } from "@/components/kirtan-saanjh/kirtan-saanjh-volunteer-table-columns";

import { getDefaultFiscalYear } from "@/components/shared/fiscal-year-filter";
import { useGetKirtanSaanjhVolunteersQuery } from "@/store/api/kirtan-saanjh-api";
import { useDebounce } from "@workspace/ui/hooks/use-debounce";

export function KirtanSaanjhVolunteerTable() {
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
  const [searchQuery, setSearchQuery] = React.useState("");
  const debouncedSearchQuery = useDebounce(searchQuery, 300);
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
      debouncedSearchQuery ? `search=${encodeURIComponent(debouncedSearchQuery)}` : "",
      filterParams ? `${filterParams}` : "",
      sortingParams ? `sortBy=${sortingParams}` : "",
      fiscalYearFilter.length > 0
        ? fiscalYearFilter.map(fy => `fiscalYear=${encodeURIComponent(fy)}`).join("&")
        : "",
    ]
      .filter(Boolean)
      .join("&");

    return resolvedQueryString;
  }, [columnFilters, sorting, pagination, fiscalYearFilter, debouncedSearchQuery]);

  const { data: volunteers, isLoading, isFetching, isError, refetch } =
    useGetKirtanSaanjhVolunteersQuery(queryString);

  const table = useReactTable({
    data: volunteers?.results ?? [],
    columns: kirtanSaanjhVolunteerTableColumns,
    state: {
      sorting,
      columnVisibility,
      columnFilters,
      pagination,
    },
    manualPagination: true,
    manualFiltering: true,
    manualSorting: true,
    rowCount: volunteers?.totalResults ?? 0,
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
      <KirtanSaanjhVolunteerTableToolbar
        table={table}
        searchQuery={searchQuery}
        onSearchChange={(value) => {
          setSearchQuery(value);
          setPagination((prev) => ({ ...prev, pageIndex: 0 }));
        }}
        fiscalYearFilter={fiscalYearFilter}
        onFiscalYearFilterChange={handleFiscalYearFilterChange}
      />
      <DataTable table={table} isLoading={isLoading} isFetching={isFetching} error={isError} onRetry={refetch} searchValue={searchQuery} onSearchChange={setSearchQuery} />
      <DataTablePagination table={table} />
    </div>
  );
}
