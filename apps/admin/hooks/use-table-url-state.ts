"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";
import { ColumnFiltersState, SortingState, Table } from "@tanstack/react-table";

type TableUrlStateOptions = {
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  searchColumnId?: string;
};

function encode(value: unknown) {
  return encodeURIComponent(JSON.stringify(value));
}

function decode<T>(value: string | null): T | undefined {
  if (!value) return undefined;
  try {
    return JSON.parse(decodeURIComponent(value)) as T;
  } catch {
    return undefined;
  }
}

export function useTableUrlState<TData>(table: Table<TData>, options: TableUrlStateOptions = {}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const hydrated = useRef(false);

  const hydratedPath = useRef<string | null>(null);

  useEffect(() => {
    if (hydratedPath.current === pathname) return;
    hydratedPath.current = pathname;
    const page = Number(searchParams.get("tablePage"));
    const pageSize = Number(searchParams.get("tablePageSize"));
    const sorting = decode<SortingState>(searchParams.get("tableSort"));
    const filters = decode<ColumnFiltersState>(searchParams.get("tableFilters"));

    if (Number.isInteger(page) && page >= 0) table.setPageIndex(page);
    if (Number.isInteger(pageSize) && pageSize > 0) table.setPageSize(pageSize);
    if (sorting) table.setSorting(sorting);
    if (filters) table.setColumnFilters(filters);
    if (options.onSearchChange) options.onSearchChange(searchParams.get("search") ?? "");
    if (!options.onSearchChange && options.searchColumnId) {
      const search = searchParams.get("search");
      if (search && table.getColumn(options.searchColumnId)) {
        table.getColumn(options.searchColumnId)?.setFilterValue(search);
      }
    }
    hydrated.current = true;
  }, [pathname, searchParams, table, options]);

  const { pageIndex, pageSize } = table.getState().pagination;
  const sorting = table.getState().sorting;
  const columnFilters = table.getState().columnFilters;
  const columnSearch = options.searchColumnId
    ? columnFilters.find((filter) => filter.id === options.searchColumnId)?.value
    : undefined;
  const searchValue = options.searchValue ?? (typeof columnSearch === "string" ? columnSearch : "");

  useEffect(() => {
    if (!hydrated.current) return;
    const params = new URLSearchParams(searchParams.toString());
    params.set("tablePage", String(pageIndex));
    params.set("tablePageSize", String(pageSize));
    sorting.length ? params.set("tableSort", encode(sorting)) : params.delete("tableSort");
    columnFilters.length ? params.set("tableFilters", encode(columnFilters)) : params.delete("tableFilters");
    searchValue
      ? params.set("search", searchValue)
      : params.delete("search");
    const nextUrl = `${pathname}?${params.toString()}`;
    if (`${pathname}?${searchParams.toString()}` !== nextUrl) {
      router.replace(nextUrl, { scroll: false });
    }
  }, [columnFilters, pageIndex, pageSize, pathname, router, searchParams, searchValue, sorting]);
}
