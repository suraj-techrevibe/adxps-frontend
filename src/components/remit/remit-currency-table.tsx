"use client";

import React from "react";
import {
  PaginationState,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from "@tanstack/react-table";

import { DataTable } from "@/components/ui/data-table";
import { useGetRemitCurrenciesQuery } from "@/store/api/remitApi";
import { DataTablePagination } from "@/components/ui/data-table-pagination";
import { remitCurrencyTableColumns } from "@/components/remit/remit-currency-table-columns";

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

  const { data: remitCurrencies, isLoading } =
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
      <DataTable table={table} isLoading={isLoading} />
      <DataTablePagination table={table} />
    </div>
  );
}
