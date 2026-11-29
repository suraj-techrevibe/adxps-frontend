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
import {
  EventBookingPaymentStatusEnum,
  EventBookingTicketStatusEnum,
} from "@workspace/types/event";
import { Button } from "@workspace/ui/components/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select";
import { useGetMyEventsQuery } from "@/store/api/eventApi";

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
  const [eventId, setEventId] = React.useState("all");
  const [paymentStatus, setPaymentStatus] = React.useState("all");
  const [ticketStatus, setTicketStatus] = React.useState("all");
  const [fiscalYear, setFiscalYear] = React.useState("all");
  const { data: events } = useGetMyEventsQuery("limit=100&page=1");

  React.useEffect(() => {
    const t = setTimeout(() => setDebouncedKeywords(keywords), 400);
    return () => clearTimeout(t);
  }, [keywords]);

  const queryString = React.useMemo(() => {
    const parts = [
      `limit=${pagination.pageSize}`,
      `page=${pagination.pageIndex + 1}`,
    ];
    if (debouncedKeywords)
      parts.push(`keywords=${encodeURIComponent(debouncedKeywords)}`);
    if (eventId !== "all") parts.push(`eventId=${eventId}`);
    if (paymentStatus !== "all") parts.push(`paymentStatus=${paymentStatus}`);
    if (ticketStatus !== "all") parts.push(`ticketStatus=${ticketStatus}`);
    if (fiscalYear !== "all")
      parts.push(`fiscalYear=${encodeURIComponent(fiscalYear)}`);
    return parts.join("&");
  }, [
    pagination,
    debouncedKeywords,
    eventId,
    paymentStatus,
    ticketStatus,
    fiscalYear,
  ]);

  const { data, isLoading } = useGetMyBookingsQuery(queryString);

  React.useEffect(() => {
    setPagination((current) => ({ ...current, pageIndex: 0 }));
  }, [debouncedKeywords, eventId, paymentStatus, ticketStatus, fiscalYear]);

  const resetFilters = () => {
    setKeywords("");
    setEventId("all");
    setPaymentStatus("all");
    setTicketStatus("all");
    setFiscalYear("all");
  };

  const hasFilters = Boolean(
    keywords ||
      eventId !== "all" ||
      paymentStatus !== "all" ||
      ticketStatus !== "all" ||
      fiscalYear !== "all",
  );
  const paymentCounts = data?.paymentStatusCounts ?? {};
  const ticketCounts = data?.ticketStatusCounts ?? {};
  const totalTickets = Object.values(ticketCounts).reduce(
    (sum, count) => sum + count,
    0,
  );
  const currency = data?.results[0]?.currency ?? "AUD";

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
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <div className="flex min-h-10 items-center gap-2 rounded-md border px-3 py-1.5 sm:col-span-2 xl:col-span-2">
          <Search className="size-4 shrink-0 text-muted-foreground" />
          <input
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            placeholder="Search by name, email, reference…"
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>
        <Select value={eventId} onValueChange={setEventId}>
          <SelectTrigger>
            <SelectValue placeholder="All events" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All events</SelectItem>
            {(events?.results ?? []).map((event) => (
              <SelectItem key={event.id} value={event.id}>
                {event.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={paymentStatus} onValueChange={setPaymentStatus}>
          <SelectTrigger>
            <SelectValue placeholder="All payment statuses" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All payment statuses</SelectItem>
            {Object.values(EventBookingPaymentStatusEnum).map((status) => (
              <SelectItem key={status} value={status}>
                {status}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={ticketStatus} onValueChange={setTicketStatus}>
          <SelectTrigger>
            <SelectValue placeholder="All ticket statuses" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All ticket statuses</SelectItem>
            {Object.values(EventBookingTicketStatusEnum).map((status) => (
              <SelectItem key={status} value={status}>
                {status}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Select value={fiscalYear} onValueChange={setFiscalYear}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="All fiscal years" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All fiscal years</SelectItem>
            {[2026, 2025, 2024].map((year) => (
              <SelectItem key={year} value={`${year}/${year + 1}`}>
                FY {year}/{year + 1}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {hasFilters ? (
          <Button variant="outline" onClick={resetFilters}>
            Reset filters
          </Button>
        ) : null}
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["Total bookings", data?.totalResults ?? 0],
          ["Tickets issued", totalTickets],
          [
            "Paid bookings",
            paymentCounts[EventBookingPaymentStatusEnum.PAID] ?? 0,
          ],
          [
            "Paid revenue",
            `${currency} ${(data?.chargeStats?.grossAmount ?? 0).toFixed(2)}`,
          ],
        ].map(([label, value]) => (
          <div key={String(label)} className="rounded-lg border bg-card p-4">
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="mt-1 text-2xl font-semibold">{value}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
        {Object.values(EventBookingPaymentStatusEnum).map((status) => (
          <span key={status}>
            {status}:{" "}
            <strong className="text-foreground">
              {paymentCounts[status] ?? 0}
            </strong>
          </span>
        ))}
      </div>
      <div className="overflow-hidden rounded-md border">
        <DataTable table={table} isLoading={isLoading} />
      </div>
      <DataTablePagination table={table} />
    </div>
  );
}
