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
import { eventTableColumns } from "@/components/event/event-table-columns";
import { EventTableToolbar } from "@/components/event/event-table-toolbar";
import { DataTablePagination } from "@/components/shared/data-table-pagination";
import { useDebounce } from "@workspace/ui/hooks/use-debounce";

import { getDefaultFiscalYear } from "@/components/shared/fiscal-year-filter";
import { useGetEventsQuery } from "@/store/api/event-api";

export function EventTable() {
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({
      organizer: false,
    });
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
  const [fiscalYearFilter, setFiscalYearFilter] = React.useState<string[]>([getDefaultFiscalYear()]);

  const handleFiscalYearFilterChange = React.useCallback((value: string[]) => {
    setFiscalYearFilter(value);
    setPagination((prev) => ({ ...prev, pageIndex: 0 }));
  }, []);

  const queryString = React.useMemo(() => {
    const filterParams = columnFilters
      .filter((filter) => filter.value != null && filter.value !== "")
      .flatMap((filter) => {
        if (Array.isArray(filter.value)) {
          return filter.value.map(
            (v) => `${filter.id}=${encodeURIComponent(v)}`
          );
        }
        return `${filter.id}=${encodeURIComponent(String(filter.value))}`;
      })
      .join("&");

    const sortingParams = sorting
      .map(
        (sort) => `${sort.id.replace("_", ".")}:${sort.desc ? "desc" : "asc"}`
      )
      .join(",");

    const resolvedQueryString = [
      `limit=${pagination.pageSize}`,
      `page=${pagination.pageIndex + 1}`,
      debouncedSearchQuery ? `keywords=${encodeURIComponent(debouncedSearchQuery)}` : "",
      filterParams ? `${filterParams}` : "",
      sortingParams ? `sortBy=${sortingParams}` : "",
      fiscalYearFilter.length > 0 ? fiscalYearFilter.map(fy => `fiscalYear=${encodeURIComponent(fy)}`).join("&") : "",
    ]
      .filter(Boolean)
      .join("&");

    return resolvedQueryString;
  }, [columnFilters, sorting, pagination, fiscalYearFilter, debouncedSearchQuery]);

  const { data: events, isLoading, isFetching, isError, refetch } = useGetEventsQuery(queryString);

  const table = useReactTable({
    data: events?.results ?? [],
    columns: eventTableColumns,
    state: {
      sorting,
      pagination,
      columnFilters,
      columnVisibility,
    },
    manualPagination: true,
    manualFiltering: true,
    manualSorting: true,
    rowCount: events?.totalResults ?? 0,
    onSortingChange: setSorting,
    onPaginationChange: setPagination,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
  });

  return (
    <div className="space-y-4">
      <EventTableToolbar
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
