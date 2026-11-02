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

import { useDebounce } from "@workspace/ui/hooks/use-debounce";
import { DataTable } from "@/components/shared/data-table";
import { userTableColumns } from "@/components/user/user-table-columns";
import { UserTableToolbar } from "@/components/user/user-table-toolbar";
import { DataTablePagination } from "@/components/shared/data-table-pagination";

import { getDefaultFiscalYear } from "@/components/shared/fiscal-year-filter";
import { useGetUsersQuery } from "@/store/api/user-api";

export function UserTable() {
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
  
  const [pagination, setPagination] = React.useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  const [searchQuery, setSearchQuery] = React.useState<string>("");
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
          return filter.value.map((v) => `${filter.id}=${encodeURIComponent(v)}`);
        }
        return `${filter.id}=${encodeURIComponent(String(filter.value))}`;
      })
      .join("&");

    const sortingParams = sorting
      .map((sort) => `${sort.id}:${sort.desc ? "desc" : "asc"}`)
      .join(",");

    return [
      `limit=${pagination.pageSize}`,
      `page=${pagination.pageIndex + 1}`,
      debouncedSearchQuery ? `search=${encodeURIComponent(debouncedSearchQuery)}` : "",
      filterParams ? `${filterParams}` : "",
      sortingParams ? `sortBy=${sortingParams}` : "",
      fiscalYearFilter.length > 0 ? fiscalYearFilter.map(fy => `fiscalYear=${encodeURIComponent(fy)}`).join("&") : "",
    ]
      .filter(Boolean)
      .join("&");
  }, [columnFilters, sorting, pagination, debouncedSearchQuery, fiscalYearFilter]);

  const { data: users, isLoading, isFetching, isError, refetch } = useGetUsersQuery(queryString);

  const table = useReactTable({
    data: users?.results ?? [],
    columns: userTableColumns,
    state: {
      sorting,
      columnVisibility,
      columnFilters,
      pagination,
    },
    manualPagination: true,
    manualFiltering: true,
    manualSorting: true,
    rowCount: users?.totalResults ?? 0,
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
      <UserTableToolbar 
        table={table} 
        searchQuery={searchQuery} 
        onSearchChange={setSearchQuery}
        fiscalYearFilter={fiscalYearFilter}
        onFiscalYearFilterChange={handleFiscalYearFilterChange}
      />
      <DataTable table={table} isLoading={isLoading} isFetching={isFetching} error={isError} onRetry={refetch} searchValue={searchQuery} onSearchChange={setSearchQuery} />
      <DataTablePagination table={table} />
    </div>
  );
}
