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
import { toast } from "@workspace/ui/components/sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@workspace/ui/components/card";
import { getCurrencySymbol } from "@workspace/utils/get-currency-symbol";

import { cn } from "@workspace/ui/lib/utils";
import { DataTable } from "@/components/shared/data-table";
import { DataTablePagination } from "@/components/shared/data-table-pagination";
import { EventBookingTableToolbar } from "@/components/event/event-booking-toolbar";
import { eventBookingTableColumns } from "@/components/event/event-booking-table-columns";
import { eventBookingTicketStatuses } from "@/constants/event/event-booking-ticket-statuses";
import { useAppSelector } from "@/hooks/use-app-selector";
import { hasPermission } from "@/lib/access";

import {
  useGetEventBookingsQuery,
  useGetEventsQuery,
  useLazyGetEventBookingsQuery,
} from "@/store/api/event-api";
import { getDefaultFiscalYear } from "./event-booking-table-fiscal-year-filter";
import { EventBookingTableSearchInput } from "./event-booking-table-search-input";
import { exportBookingsToCSV } from "@/utils/export-to-csv";

interface EventBookingTableProps {
  eventId?: string;
}

export function EventBookingTable({ eventId }: EventBookingTableProps) {
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({
      eventId: false,
      payment_method: false,
      payment_status: true,
      ticketVariant: true,
    });
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [pagination, setPagination] = React.useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    [],
  );
  const [globalFilter, setGlobalFilter] = React.useState<string>("");
  const [fiscalYearFilter, setFiscalYearFilter] = React.useState<string[]>(
    eventId ? [] : [getDefaultFiscalYear()],
  );

  const profile = useAppSelector((state) => state.profile.info);

  const queryString = React.useMemo(() => {
    const filterParams = columnFilters
      .filter((filter) => filter.value != null && filter.value !== "")
      .flatMap((filter) => {
        if (Array.isArray(filter.value)) {
          return filter.value.map(
            (v) => `${filter.id}=${encodeURIComponent(v)}`,
          );
        }
        return `${filter.id}=${encodeURIComponent(String(filter.value))}`;
      })
      .join("&");

    const sortingParams = sorting
      .map((sort) => `${sort.id}:${sort.desc ? "desc" : "asc"}`)
      .join(",");

    const resolvedQueryString = [
      `limit=${pagination.pageSize}`,
      `page=${pagination.pageIndex + 1}`,
      eventId ? `eventId=${encodeURIComponent(eventId)}` : "",
      filterParams ? `${filterParams}` : "",
      sortingParams ? `sortBy=${sortingParams}` : "",
      globalFilter.length ? `keywords=${encodeURIComponent(globalFilter)}` : "",
      fiscalYearFilter.length > 0
        ? fiscalYearFilter
            .map((fy) => `fiscalYear=${encodeURIComponent(fy)}`)
            .join("&")
        : "",
    ]
      .filter(Boolean)
      .join("&");

    return resolvedQueryString;
  }, [
    columnFilters,
    sorting,
    pagination,
    globalFilter,
    fiscalYearFilter,
    eventId,
  ]);

  const handleChangeGlobalFilter = React.useCallback((value: string) => {
    setGlobalFilter(value);
    setPagination((prev) => ({ ...prev, pageIndex: 0 }));
  }, []);

  const handleFiscalYearFilterChange = React.useCallback((value: string[]) => {
    setFiscalYearFilter(value);
    setPagination((prev) => ({ ...prev, pageIndex: 0 }));
  }, []);

  const { data: eventBookings, isLoading, isFetching, isError, refetch } =
    useGetEventBookingsQuery(queryString);

  // Only the export filename needs the catalogue; agents can't read it.
  const canReadEvents = hasPermission(profile, "GET_EVENTS");
  const { data: allEvents } = useGetEventsQuery("limit=100&page=1", {
    skip: !canReadEvents,
  });

  const [fetchBookingsForExport] = useLazyGetEventBookingsQuery();

  const handleExport = React.useCallback(
    async (selectedEventId?: string | number) => {
      try {
        const scopedEventId = eventId ?? selectedEventId;

        // Build query for export (all results, no pagination limit)
        const exportQueryParts = [
          "limit=10000", // Temporary upper bound until the API supports async exports.
          "page=1",
        ];

        const filterParams = columnFilters
          .filter((filter) => filter.value != null && filter.value !== "")
          .filter((filter) => filter.id !== "eventId") // Will handle eventId separately
          .flatMap((filter) => {
            if (Array.isArray(filter.value)) {
              return filter.value.map(
                (v) => `${filter.id}=${encodeURIComponent(v)}`,
              );
            }
            return `${filter.id}=${encodeURIComponent(String(filter.value))}`;
          });

        if (scopedEventId) {
          filterParams.push(
            `eventId=${encodeURIComponent(String(scopedEventId))}`,
          );
        }

        if (filterParams.length > 0) {
          exportQueryParts.push(...filterParams);
        }

        if (globalFilter.length) {
          exportQueryParts.push(`keywords=${encodeURIComponent(globalFilter)}`);
        }

        if (fiscalYearFilter.length > 0) {
          fiscalYearFilter.forEach((fy) =>
            exportQueryParts.push(`fiscalYear=${encodeURIComponent(fy)}`),
          );
        }

        if (sorting.length > 0) {
          exportQueryParts.push(
            `sortBy=${encodeURIComponent(sorting.map((sort) => `${sort.id}:${sort.desc ? "desc" : "asc"}`).join(","))}`,
          );
        }

        const exportQueryString = exportQueryParts.join("&");

        // Fetch all bookings for export using Redux query
        const result = await fetchBookingsForExport(exportQueryString);

        if (result.error) {
          throw new Error("Failed to fetch bookings for export");
        }

        const bookings = result.data?.results || [];

        if (bookings.length === 0) {
          toast.error("No bookings to export");
          return;
        }

        // Get event title if specific event was selected
        let eventTitle = undefined;
        if (scopedEventId) {
          const selectedEvent = allEvents?.results.find(
            (e: any) => e.id === scopedEventId,
          );
          eventTitle = selectedEvent?.title;
        }

        const filename = eventTitle
          ? `bookings-${eventTitle.replace(/\s+/g, "-")}-${new Date().toISOString().split("T")[0]}.csv`
          : `bookings-${new Date().toISOString().split("T")[0]}.csv`;

        exportBookingsToCSV(bookings, filename);
        toast.success("Bookings exported successfully");
      } catch (error) {
        console.error("Export failed:", error);
        toast.error("Failed to export bookings. Please try again.");
      }
    },
    [
      columnFilters,
      globalFilter,
      fiscalYearFilter,
      allEvents,
      fetchBookingsForExport,
      eventId,
      sorting,
    ],
  );

  const table = useReactTable({
    data: eventBookings?.results ?? [],
    columns: eventBookingTableColumns,
    state: {
      sorting,
      pagination,
      columnFilters,
      columnVisibility,
    },
    manualPagination: true,
    manualFiltering: true,
    manualSorting: true,
    rowCount: eventBookings?.totalResults ?? 0,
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

  const hasActiveFilters =
    globalFilter.length > 0 ||
    columnFilters.length > 0 ||
    fiscalYearFilter.length > 0;

  const ticketStatusCounts = React.useMemo(() => {
    if (eventBookings?.ticketStatusCounts) {
      return new Map(Object.entries(eventBookings.ticketStatusCounts));
    }

    const counts = new Map<string, number>();

    for (const booking of eventBookings?.results ?? []) {
      for (const ticket of booking.tickets) {
        counts.set(ticket.status, (counts.get(ticket.status) ?? 0) + 1);
      }
    }

    return counts;
  }, [eventBookings?.results, eventBookings?.ticketStatusCounts]);

  const showEmptyState =
    !!eventId &&
    !isLoading &&
    (eventBookings?.totalResults ?? 0) === 0 &&
    !hasActiveFilters;

  if (showEmptyState) {
    return (
      <div className="rounded-md border p-6 text-center space-y-1">
        <p className="font-medium">No bookings yet</p>
        <p className="text-sm text-muted-foreground">
          This event doesn&apos;t have any bookings yet.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <EventBookingTableToolbar
        table={table}
        onExport={handleExport}
        fiscalYearFilter={fiscalYearFilter}
        onFiscalYearFilterChange={handleFiscalYearFilterChange}
        hideEventFilter={!!eventId}
      >
        <EventBookingTableSearchInput
          text={globalFilter}
          handleChangeText={handleChangeGlobalFilter}
        />
      </EventBookingTableToolbar>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
        <span className="font-medium text-muted-foreground">
          Ticket status:
        </span>
        {eventBookingTicketStatuses.map((status) => (
          <span key={status.value} className="flex items-center gap-1.5">
            <span
              className={cn(
                "inline-flex min-w-5 h-5 items-center justify-center rounded-full px-1 text-[11px] font-bold leading-none",
                status.className,
              )}
              aria-label={`${status.label}: ${ticketStatusCounts.get(status.value) ?? 0}`}
            >
              {ticketStatusCounts.get(status.value) ?? 0}
            </span>
            <span>{status.label}</span>
          </span>
        ))}
      </div>
      <ChargeStatsCard
        stats={eventBookings?.chargeStats}
        currency={eventBookings?.results?.[0]?.currency ?? "AUD"}
      />
      <DataTable
        table={table}
        isLoading={isLoading}
        isFetching={isFetching}
        error={isError}
        onRetry={refetch}
        searchValue={globalFilter}
        onSearchChange={handleChangeGlobalFilter}
        emptyMessage={
          hasActiveFilters ? "No bookings match your search." : "No results."
        }
      />
      <DataTablePagination table={table} />
    </div>
  );
}

function ChargeStatsCard({
  stats,
  currency,
}: {
  stats?: {
    transactionCount: number;
    grossAmount: number;
    stripeProcessingFee: number;
    gstAmount: number;
    platformFeeAmount: number;
    netAmount: number;
  };
  currency: string;
}) {
  const symbol = getCurrencySymbol(currency);
  const formatAmount = (amount = 0) => `${symbol}${amount.toFixed(2)}`;

  return (
    <Card className="gap-3">
      <CardHeader className="px-4 py-3">
        <CardTitle className="text-sm">
          Overall charges ({stats?.transactionCount ?? 0} paid Stripe transactions)
        </CardTitle>
      </CardHeader>
      <CardContent className="px-4 pb-4 grid grid-cols-2 md:grid-cols-5 gap-3">
        <ChargeStat label="Gross collected" value={formatAmount(stats?.grossAmount)} />
        <ChargeStat label="Stripe (3%)" value={formatAmount(stats?.stripeProcessingFee)} />
        <ChargeStat label="GST (10%)" value={formatAmount(stats?.gstAmount)} />
        <ChargeStat label="Platform fees" value={formatAmount(stats?.platformFeeAmount)} />
        <ChargeStat label="Net proceeds" value={formatAmount(stats?.netAmount)} />
      </CardContent>
    </Card>
  );
}

function ChargeStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border px-3 py-2">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="font-semibold text-sm mt-1">{value}</p>
    </div>
  );
}
