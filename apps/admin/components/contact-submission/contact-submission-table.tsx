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
import { contactSubmissionTableColumns } from "@/components/contact-submission/contact-submission-table-columns";
import { ContactSubmissionTableToolbar } from "@/components/contact-submission/contact-submission-table-toolbar";

import { getDefaultFiscalYear } from "@/components/shared/fiscal-year-filter";
import {
  useGetContactSubmissionsQuery,
  useLazyGetContactSubmissionsQuery,
} from "@/store/api/contact-submission-api";
import { exportContactSubmissionsToCSV } from "@/utils/export-contact-submissions";
import { useDebounce } from "@workspace/ui/hooks/use-debounce";
import { toast } from "@workspace/ui/components/sonner";

export function ContactSubmissionTable() {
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
  const [searchQuery, setSearchQuery] = React.useState("");
  const debouncedSearchQuery = useDebounce(searchQuery, 300);
  const [fiscalYearFilter, setFiscalYearFilter] = React.useState<string[]>([getDefaultFiscalYear()]);

  const [isExporting, setIsExporting] = React.useState(false);

  const handleFiscalYearFilterChange = React.useCallback((value: string[]) => {
    setFiscalYearFilter(value);
    setPagination((prev) => ({ ...prev, pageIndex: 0 }));
  }, []);

  const baseFilterQueryString = React.useMemo(() => {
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

    const sortingParams = sorting
      .map((sort) => `${sort.id}:${sort.desc ? "desc" : "asc"}`)
      .join(",");

    return [
      debouncedSearchQuery ? `search=${encodeURIComponent(debouncedSearchQuery)}` : "",
      filterParams ? `${filterParams}` : "",
      sortingParams ? `sortBy=${sortingParams}` : "",
      fiscalYearFilter.length > 0 ? fiscalYearFilter.map(fy => `fiscalYear=${encodeURIComponent(fy)}`).join("&") : "",
    ]
      .filter(Boolean)
      .join("&");
  }, [columnFilters, sorting, fiscalYearFilter, debouncedSearchQuery]);

  const queryString = React.useMemo(() => {
    return [
      `limit=${pagination.pageSize}`,
      `page=${pagination.pageIndex + 1}`,
      baseFilterQueryString,
    ]
      .filter(Boolean)
      .join("&");
  }, [pagination, baseFilterQueryString]);

  const { data, isLoading, isFetching, isError, refetch } = useGetContactSubmissionsQuery(queryString);
  const [fetchContactSubmissions] = useLazyGetContactSubmissionsQuery();

  const handleExportCsv = React.useCallback(async () => {
    if (isExporting) return;
    setIsExporting(true);
    try {
      const exportLimit = 100;
      const firstPageQuery = [
        `limit=${exportLimit}`,
        "page=1",
        baseFilterQueryString,
      ]
        .filter(Boolean)
        .join("&");

      const firstPage = await fetchContactSubmissions(firstPageQuery, false).unwrap();
      const allRows = [...(firstPage.results ?? [])];
      const totalPages = firstPage.totalPages ?? 1;

      for (let page = 2; page <= totalPages; page += 1) {
        const pageQuery = [
          `limit=${exportLimit}`,
          `page=${page}`,
          baseFilterQueryString,
        ]
          .filter(Boolean)
          .join("&");
        const nextPage = await fetchContactSubmissions(pageQuery, false).unwrap();
        allRows.push(...(nextPage.results ?? []));
      }

      if (allRows.length === 0) {
        toast.info("No enquiries match the current filters");
        return;
      }

      exportContactSubmissionsToCSV(allRows, {
        filename: `contact-submissions-${new Date().toISOString().slice(0, 10)}.csv`,
        columnVisibility,
      });
      toast.success(`Exported ${allRows.length} enquiries`);
    } catch {
      toast.error("Failed to export enquiries. Please try again.");
    } finally {
      setIsExporting(false);
    }
  }, [isExporting, baseFilterQueryString, fetchContactSubmissions, columnVisibility]);

  const table = useReactTable({
    data: data?.results ?? [],
    columns: contactSubmissionTableColumns,
    state: {
      sorting,
      columnVisibility,
      columnFilters,
      pagination,
    },
    manualPagination: true,
    manualFiltering: true,
    manualSorting: true,
    rowCount: data?.totalResults ?? 0,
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
      <ContactSubmissionTableToolbar
        table={table}
        searchQuery={searchQuery}
        onSearchChange={(value) => {
          setSearchQuery(value);
          setPagination((prev) => ({ ...prev, pageIndex: 0 }));
        }}
        fiscalYearFilter={fiscalYearFilter}
        onFiscalYearFilterChange={handleFiscalYearFilterChange}
        onExportCsv={handleExportCsv}
        isExporting={isExporting}
      />
      <DataTable table={table} isLoading={isLoading} isFetching={isFetching} error={isError} onRetry={refetch} searchValue={searchQuery} onSearchChange={setSearchQuery} />
      <DataTablePagination table={table} />
    </div>
  );
}
