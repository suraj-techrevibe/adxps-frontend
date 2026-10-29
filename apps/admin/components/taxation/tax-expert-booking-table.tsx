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
import { taxExpertBookingTableColumns } from "@/components/taxation/tax-expert-booking-table-columns";
import { TaxExpertBookingTableToolbar } from "@/components/taxation/tax-expert-booking-table-toolbar";

import { getDefaultFiscalYear } from "@/components/shared/fiscal-year-filter";
import { useGetTaxExpertBookingsQuery } from "@/store/api/taxation-api";

export function TaxExpertBookingTable() {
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
  const [searchText, setSearchText] = React.useState("");
  const [workflowStatusFilter, setWorkflowStatusFilter] = React.useState<
    string[]
  >([]);
  const [paymentStatusFilter, setPaymentStatusFilter] = React.useState<
    string[]
  >([]);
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

    const searchParam = searchText
      ? `search=${encodeURIComponent(searchText)}`
      : "";

    const workflowStatusParams = workflowStatusFilter
      .map((v) => `workflow_status=${encodeURIComponent(v)}`)
      .join("&");

    const paymentStatusParams = paymentStatusFilter
      .map((v) => `payment_status=${encodeURIComponent(v)}`)
      .join("&");

    const sortingParams = sorting
      .map((sort) => `${sort.id}:${sort.desc ? "desc" : "asc"}`)
      .join(",");

    const resolvedQueryString = [
      `limit=${pagination.pageSize}`,
      `page=${pagination.pageIndex + 1}`,
      filterParams ? `${filterParams}` : "",
      searchParam,
      workflowStatusParams,
      paymentStatusParams,
      sortingParams ? `sortBy=${sortingParams}` : "",
      fiscalYearFilter.length > 0 ? fiscalYearFilter.map(fy => `fiscalYear=${encodeURIComponent(fy)}`).join("&") : "",
    ]
      .filter(Boolean)
      .join("&");

    return resolvedQueryString;
  }, [
    columnFilters,
    searchText,
    workflowStatusFilter,
    paymentStatusFilter,
    sorting,
    pagination,
    fiscalYearFilter,
  ]);

  const { data: taxExpertBookings, isLoading, isFetching, isError, refetch } =
    useGetTaxExpertBookingsQuery(queryString);

  const table = useReactTable({
    data: taxExpertBookings?.results ?? [],
    columns: taxExpertBookingTableColumns,
    state: {
      sorting,
      columnVisibility,
      columnFilters,
      pagination,
    },
    manualPagination: true,
    manualFiltering: true,
    manualSorting: true,
    rowCount: taxExpertBookings?.totalResults ?? 0,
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
      <TaxExpertBookingTableToolbar
        table={table}
        searchText={searchText}
        onSearchChange={setSearchText}
        workflowStatusFilter={workflowStatusFilter}
        onWorkflowStatusFilterChange={setWorkflowStatusFilter}
        paymentStatusFilter={paymentStatusFilter}
        onPaymentStatusFilterChange={setPaymentStatusFilter}
        fiscalYearFilter={fiscalYearFilter}
        onFiscalYearFilterChange={handleFiscalYearFilterChange}
      />
      <DataTable table={table} isLoading={isLoading} isFetching={isFetching} error={isError} onRetry={refetch} searchValue={searchText} onSearchChange={setSearchText} />
      <DataTablePagination table={table} />
    </div>
  );
}
