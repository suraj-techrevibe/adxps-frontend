"use client";

import React from "react";
import { createColumnHelper } from "@tanstack/react-table";
import { format } from "date-fns";

import { Badge } from "@workspace/ui/components/badge";
import { DataTableColumnHeader } from "@/components/shared/data-table-column-header";

import { cn } from "@workspace/ui/lib/utils";
import { Donation } from "@workspace/types/donation";
import { donationColumnHeaderMaps } from "@/constants/donation/donation-column-headers";
import { getCurrencySymbol } from "@workspace/utils/get-currency-symbol";

const columnHelper = createColumnHelper<Donation>();

function PaymentStatusBadge({ status }: { status: string }) {
  const variant =
    status === "SUCCESS"
      ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 border-green-200 dark:border-green-800"
      : status === "FAILED"
        ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 border-red-200 dark:border-red-800"
        : "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200 border-amber-200 dark:border-amber-800";
  const label =
    status === "SUCCESS" ? "Success" : status === "FAILED" ? "Failed" : "Pending";
  return (
    <Badge variant="outline" className={cn(variant)}>
      {label}
    </Badge>
  );
}

export const donationTableColumns = [
  columnHelper.accessor("id", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={donationColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      const { pageIndex, pageSize } = info.table.getState().pagination;
      const rowIndex = pageIndex * pageSize + info.row.index + 1;
      return (
        <div className="max-w-14">{rowIndex.toString().padStart(2, "0")}</div>
      );
    },
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("amount", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={donationColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return (
        <span className="font-semibold tabular-nums">
          {getCurrencySymbol(info.row.original.currency)}
          {info.getValue()}
        </span>
      );
    },
  }),

  columnHelper.accessor("donor.name", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={donationColumnHeaderMaps}
      />
    ),
    cell: (info) => (
      <span className="truncate max-w-32 block">
        {info.getValue() ?? "—"}
      </span>
    ),
  }),

  columnHelper.accessor("donor.email", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={donationColumnHeaderMaps}
      />
    ),
    cell: (info) => (
      <span className="truncate max-w-40 block">
        {info.getValue() ?? "—"}
      </span>
    ),
  }),

  columnHelper.accessor("donor.phone", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={donationColumnHeaderMaps}
      />
    ),
    cell: (info) => (
      <span className="truncate">{info.getValue() ?? "—"}</span>
    ),
    enableHiding: true,
  }),

  columnHelper.accessor("eventSlug", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={donationColumnHeaderMaps}
      />
    ),
    cell: (info) => (
      <span className="truncate max-w-40 block">
        {info.getValue() ?? "—"}
      </span>
    ),
  }),

  columnHelper.accessor("paymentStatus", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={donationColumnHeaderMaps}
      />
    ),
    cell: (info) => <PaymentStatusBadge status={info.getValue()} />,
  }),

  columnHelper.accessor("createdAt", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={donationColumnHeaderMaps}
      />
    ),
    cell: (info) => (
      <span className="tabular-nums text-sm">
        {format(info.getValue(), "PPp")}
      </span>
    ),
  }),
];
