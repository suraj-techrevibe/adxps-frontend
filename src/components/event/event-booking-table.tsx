"use client";

import React from "react";
import {
  PaginationState,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from "@tanstack/react-table";

import { DataTable } from "@/components/ui/data-table";
import { useGetEventBookingsQuery } from "@/store/api/eventApi";
import { DataTablePagination } from "@/components/ui/data-table-pagination";
import { eventBookingTableColumns } from "@/components/event/event-booking-table-columns";

export function EventBookingTable() {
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

  const { data: eventBookings, isLoading } =
    useGetEventBookingsQuery(queryString);

  const table = useReactTable({
    data: eventBookings?.results ?? [],
    columns: eventBookingTableColumns,
    state: {
      pagination,
    },
    manualPagination: true,
    rowCount: eventBookings?.totalResults ?? 0,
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
