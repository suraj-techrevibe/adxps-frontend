"use client";

import * as React from "react";
import { Table as ReactTable, flexRender } from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/table";
import { Skeleton } from "@workspace/ui/components/skeleton";
import { Button } from "@workspace/ui/components/button";
import { useTableUrlState } from "@/hooks/use-table-url-state";

interface DataTableProps<TData> {
  table: ReactTable<TData>;
  isLoading?: boolean;
  isFetching?: boolean;
  error?: boolean;
  onRetry?: () => void;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  searchColumnId?: string;
  emptyMessage?: string;
}

export function DataTable<TData>({
  table,
  isLoading = false,
  isFetching = false,
  error = false,
  onRetry,
  searchValue,
  onSearchChange,
  searchColumnId,
  emptyMessage = "No results.",
}: DataTableProps<TData>) {
  useTableUrlState(table, { searchValue, onSearchChange, searchColumnId });

  return (
    <div className="relative rounded-md border">
      {isFetching && !isLoading && (
        <div className="absolute right-3 top-3 z-10 rounded bg-background/90 px-2 py-1 text-xs text-muted-foreground shadow-sm">
          Updating…
        </div>
      )}
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                return (
                  <TableHead key={header.id} colSpan={header.colSpan}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                );
              })}
            </TableRow>
          ))}
        </TableHeader>

        <TableBody>
          {isLoading ? (
            <>
              {Array.from({
                length: 5,
              }).map((_, index) => {
                return (
                  <TableRow key={index}>
                    <TableCell colSpan={table.getAllColumns().length}>
                      <Skeleton className="w-full h-8 bg-muted-foreground/20" />
                    </TableCell>
                  </TableRow>
                );
              })}
            </>
          ) : error ? (
            <TableRow>
              <TableCell colSpan={table.getAllColumns().length} className="h-24 text-center">
                <div className="flex flex-col items-center gap-2">
                  <span>Couldn&apos;t load these records.</span>
                  {onRetry && <Button variant="outline" size="sm" onClick={onRetry}>Retry</Button>}
                </div>
              </TableCell>
            </TableRow>
          ) : (
            <>
              {table.getRowModel().rows?.length ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow
                    key={row.id}
                    data-state={row.getIsSelected() && "selected"}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={table.getAllColumns().length}
                    className="h-24 text-center"
                  >
                    {emptyMessage}
                  </TableCell>
                </TableRow>
              )}
            </>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
