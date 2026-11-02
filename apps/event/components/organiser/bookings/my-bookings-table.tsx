"use client";

import React from "react";
import {
  PaginationState,
  SortingState,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { Search } from "lucide-react";

import { DataTable } from "@/components/organiser/shared/data-table";
import { DataTablePagination } from "@/components/organiser/shared/data-table-pagination";
import { myBookingsColumns } from "@/components/organiser/bookings/my-bookings-table-columns";
import { useGetMyBookingsQuery } from "@/store/api/eventApi";

export function MyBookingsTable() {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [pagination, setPagination] = React.useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });
  const [keywords, setKeywords] = React.useState("");
  const [debouncedKeywords, setDebouncedKeywords] = React.useState("");

  React.useEffect(() => {
    const t = setTimeout(() => setDebouncedKeywords(keywords), 400);
    return () => clearTimeout(t);
  }, [keywords]);

  const queryString = React.useMemo(() => {
    const parts = [
      `limit=${pagination.pageSize}`,
      `page=${pagination.pageIndex + 1}`,
    ];
    if (debouncedKeywords) parts.push(`keywords=${encodeURIComponent(debouncedKeywords)}`);
    return parts.join("&");
  }, [pagination, debouncedKeywords]);

  const { data, isLoading } = useGetMyBookingsQuery(queryString);

  const table = useReactTable({
    data: data?.results ?? [],
    columns: myBookingsColumns,
    state: { sorting, pagination },
    manualPagination: true,
    rowCount: data?.totalResults ?? 0,
    onSortingChange: setSorting,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 max-w-sm border rounded-md px-3 py-1.5">
        <Search className="size-4 text-muted-foreground shrink-0" />
        <input
          value={keywords}
          onChange={(e) => setKeywords(e.target.value)}
          placeholder="Search by name, email, reference…"
          className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
      </div>
      <DataTable table={table} isLoading={isLoading} />
      <DataTablePagination table={table} />
    </div>
  );
}
