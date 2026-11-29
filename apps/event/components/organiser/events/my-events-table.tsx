"use client";

import React from "react";
import {
  ColumnFiltersState,
  PaginationState,
  SortingState,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { Search } from "lucide-react";
import { EventStatusEnum } from "@workspace/types/event";
import { Button } from "@workspace/ui/components/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select";

import { DataTable } from "@/components/organiser/shared/data-table";
import { DataTablePagination } from "@/components/organiser/shared/data-table-pagination";
import { myEventsColumns } from "@/components/organiser/events/my-events-table-columns";
import { useGetMyEventsQuery } from "@/store/api/eventApi";

export function MyEventsTable() {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    [],
  );
  const [pagination, setPagination] = React.useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });
  const [keywords, setKeywords] = React.useState("");
  const [debouncedKeywords, setDebouncedKeywords] = React.useState("");
  const [status, setStatus] = React.useState("all");
  const [pricing, setPricing] = React.useState("all");

  React.useEffect(() => {
    const timeout = setTimeout(() => setDebouncedKeywords(keywords), 400);
    return () => clearTimeout(timeout);
  }, [keywords]);

  const queryString = React.useMemo(() => {
    const parts = [
      `limit=${pagination.pageSize}`,
      `page=${pagination.pageIndex + 1}`,
    ];
    if (debouncedKeywords) {
      parts.push(`keywords=${encodeURIComponent(debouncedKeywords)}`);
    }
    if (status !== "all") parts.push(`status=${status}`);
    if (pricing !== "all") parts.push(`isFree=${pricing === "free"}`);
    return parts.join("&");
  }, [pagination, debouncedKeywords, status, pricing]);

  const { data, isLoading } = useGetMyEventsQuery(queryString);
  const { data: allEvents } = useGetMyEventsQuery("limit=100&page=1");

  React.useEffect(() => {
    setPagination((current) => ({ ...current, pageIndex: 0 }));
  }, [debouncedKeywords, status, pricing]);

  const resetFilters = () => {
    setKeywords("");
    setStatus("all");
    setPricing("all");
  };
  const eventStats = allEvents?.results ?? [];
  const hasFilters = Boolean(keywords || status !== "all" || pricing !== "all");

  const table = useReactTable({
    data: data?.results ?? [],
    columns: myEventsColumns,
    state: { sorting, pagination, columnFilters },
    manualPagination: true,
    rowCount: data?.totalResults ?? 0,
    onSortingChange: setSorting,
    onPaginationChange: setPagination,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 lg:flex-row">
        <div className="flex min-h-10 flex-1 items-center gap-2 rounded-md border px-3 py-1.5">
          <Search className="size-4 shrink-0 text-muted-foreground" />
          <input
            value={keywords}
            onChange={(event) => setKeywords(event.target.value)}
            placeholder="Search by event title, description, or tag…"
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="lg:w-[190px]">
            <SelectValue placeholder="All statuses" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            {Object.values(EventStatusEnum).map((value) => (
              <SelectItem key={value} value={value}>
                {value.replace(/_/g, " ")}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={pricing} onValueChange={setPricing}>
          <SelectTrigger className="lg:w-[150px]">
            <SelectValue placeholder="All pricing" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All pricing</SelectItem>
            <SelectItem value="paid">Paid</SelectItem>
            <SelectItem value="free">Free</SelectItem>
          </SelectContent>
        </Select>
        {hasFilters ? (
          <Button variant="outline" onClick={resetFilters}>
            Reset
          </Button>
        ) : null}
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["Total events", allEvents?.totalResults ?? 0],
          [
            "Published",
            eventStats.filter(
              (event) => event.status === EventStatusEnum.PUBLISHED,
            ).length,
          ],
          [
            "Drafts",
            eventStats.filter((event) => event.status === EventStatusEnum.DRAFT)
              .length,
          ],
          ["Paid events", eventStats.filter((event) => !event.isFree).length],
        ].map(([label, value]) => (
          <div key={String(label)} className="rounded-lg border bg-card p-4">
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="mt-1 text-2xl font-semibold">{value}</p>
          </div>
        ))}
      </div>
      <DataTable table={table} isLoading={isLoading} />
      <DataTablePagination table={table} />
    </div>
  );
}
