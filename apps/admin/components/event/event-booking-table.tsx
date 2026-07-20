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

import { DataTable } from "@/components/shared/data-table";
import { DataTablePagination } from "@/components/shared/data-table-pagination";
import { EventBookingTableToolbar } from "@/components/event/event-booking-toolbar";
import { eventBookingTableColumns } from "@/components/event/event-booking-table-columns";

import {
  useGetEventBookingsQuery,
  useGetEventsQuery,
  useLazyGetEventBookingsQuery,
} from "@/store/api/event-api";
import { getDefaultFiscalYear } from "./event-booking-table-fiscal-year-filter";
import { EventBookingTableSearchInput } from "./event-booking-table-search-input";
import { exportBookingsToCSV } from "@/utils/export-to-csv";

export function EventBookingTable() {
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
  const [fiscalYearFilter, setFiscalYearFilter] = React.useState<string[]>([getDefaultFiscalYear()]);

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
      filterParams ? `${filterParams}` : "",
      sortingParams ? `sortBy=${sortingParams}` : "",
      globalFilter.length ? `keywords=${globalFilter}` : "",
      fiscalYearFilter.length > 0 ? fiscalYearFilter.map(fy => `fiscalYear=${encodeURIComponent(fy)}`).join("&") : "",
    ]
      .filter(Boolean)
      .join("&");

    return resolvedQueryString;
  }, [columnFilters, sorting, pagination, globalFilter, fiscalYearFilter]);

  const handleChangeGlobalFilter = React.useCallback((value: string) => {
    setGlobalFilter(value);
    setPagination((prev) => ({ ...prev, pageIndex: 0 }));
  }, []);

  const handleFiscalYearFilterChange = React.useCallback((value: string[]) => {
    setFiscalYearFilter(value);
    setPagination((prev) => ({ ...prev, pageIndex: 0 }));
  }, []);

  const { data: eventBookings, isLoading } =
    useGetEventBookingsQuery(queryString);

  const { data: allEvents } = useGetEventsQuery("limit=100&page=1");

  const [fetchBookingsForExport] = useLazyGetEventBookingsQuery();

  const handleExport = React.useCallback(
    async (eventId?: string | number) => {
      try {
        // Build query for export (all results, no pagination limit)
        const exportQueryParts = [
          "limit=10000", // Large limit to get all results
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

        if (eventId) {
          filterParams.push(`eventId=${encodeURIComponent(String(eventId))}`);
        }

        if (filterParams.length > 0) {
          exportQueryParts.push(...filterParams);
        }

        if (globalFilter.length) {
          exportQueryParts.push(`keywords=${encodeURIComponent(globalFilter)}`);
        }

        if (fiscalYearFilter.length > 0) {
          fiscalYearFilter.forEach(fy => exportQueryParts.push(`fiscalYear=${encodeURIComponent(fy)}`));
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
        if (eventId) {
          const selectedEvent = allEvents?.results.find(
            (e: any) => e.id === eventId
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
    [columnFilters, globalFilter, fiscalYearFilter, allEvents, fetchBookingsForExport]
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

  return (
    <div className="space-y-4">
      <EventBookingTableToolbar
        table={table}
        onExport={handleExport}
        fiscalYearFilter={fiscalYearFilter}
        onFiscalYearFilterChange={handleFiscalYearFilterChange}
      >
        <EventBookingTableSearchInput
          text={globalFilter}
          handleChangeText={handleChangeGlobalFilter}
        />
      </EventBookingTableToolbar>
      <DataTable table={table} isLoading={isLoading} />
      <DataTablePagination table={table} />
    </div>
  );
}
