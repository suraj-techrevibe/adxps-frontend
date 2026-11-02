"use client";

import React from "react";
import {
  PaginationState,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from "@tanstack/react-table";

import { DataTable } from "@/components/shared/data-table";
import { DataTablePagination } from "@/components/shared/data-table-pagination";
import { remitCurrencyTableColumns } from "@/components/remit/remit-currency-table-columns";

import { useGetRemitCurrenciesQuery } from "@/store/api/remit-api";

export function RemitCurrencyTable() {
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

  const { data: remitCurrencies, isLoading, isFetching, isError, refetch } =
    useGetRemitCurrenciesQuery(queryString);

  const table = useReactTable({
    data: remitCurrencies?.results ?? [],
    columns: remitCurrencyTableColumns,
    state: {
      pagination,
    },
    manualPagination: true,
    rowCount: remitCurrencies?.totalResults ?? 0,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  return (
    <div className="space-y-4">
      <DataTable table={table} isLoading={isLoading} isFetching={isFetching} error={isError} onRetry={refetch} />
      <DataTablePagination table={table} />
    </div>
  );
}
