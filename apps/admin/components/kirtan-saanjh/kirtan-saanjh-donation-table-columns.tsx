"use client";

import React from "react";
import { createColumnHelper } from "@tanstack/react-table";

import { Badge } from "@workspace/ui/components/badge";
import { DataTableColumnHeader } from "@/components/shared/data-table-column-header";
import { KirtanSaanjhDonationTableRowActions } from "@/components/kirtan-saanjh/kirtan-saanjh-donation-table-row-actions";
import { cn } from "@workspace/ui/lib/utils";
import { KirtanSaanjhDonation } from "@workspace/types/kirtan-saanjh";
import { kirtanSaanjhPaymentStatuses } from "@/constants/kirtan-saanjh/kirtan-saanjh-statuses";
import { kirtanSaanjhColumnHeaderMaps } from "@/constants/kirtan-saanjh/kirtan-saanjh-column-headers";

const columnHelper = createColumnHelper<KirtanSaanjhDonation>();

export const kirtanSaanjhDonationTableColumns = [
  columnHelper.accessor("id", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={kirtanSaanjhColumnHeaderMaps}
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

  columnHelper.accessor("donorName", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={kirtanSaanjhColumnHeaderMaps}
      />
    ),
    cell: (info) => (
      <p className="text-wrap line-clamp-2">{info.getValue() || "Anonymous"}</p>
    ),
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("amount", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={kirtanSaanjhColumnHeaderMaps}
      />
    ),
    cell: (info) => (
      <p>
        {new Intl.NumberFormat("en-AU", {
          style: "currency",
          currency: info.row.original.currency || "AUD",
        }).format(info.getValue())}
      </p>
    ),
    enableSorting: true,
    enableHiding: true,
  }),

  columnHelper.accessor("currency", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={kirtanSaanjhColumnHeaderMaps}
      />
    ),
    cell: (info) => <p>{info.getValue()}</p>,
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("horacShare", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={kirtanSaanjhColumnHeaderMaps}
      />
    ),
    cell: (info) => (
      <p>
        {new Intl.NumberFormat("en-AU", {
          style: "currency",
          currency: info.row.original.currency || "AUD",
        }).format(info.getValue())}
      </p>
    ),
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("payment", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={kirtanSaanjhColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      const status = info.getValue().status;
      const option = kirtanSaanjhPaymentStatuses.find(
        (s) => s.value === status
      );
      return (
        <Badge variant="outline" className={cn(option?.className)}>
          {option?.label ?? status}
        </Badge>
      );
    },
    enableSorting: false,
    enableHiding: true,
    filterFn: (row, id, value) => {
      const payment = row.getValue(id) as { status: string } | undefined;
      return value.includes(payment?.status ?? "");
    },
    meta: {
      filterKey: "payment_status",
    },
  }),

  columnHelper.accessor("createdAt", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={kirtanSaanjhColumnHeaderMaps}
      />
    ),
    cell: (info) => (
      <p className="text-wrap line-clamp-2">
        {new Date(info.getValue()).toLocaleDateString()}
      </p>
    ),
    enableSorting: true,
    enableHiding: true,
  }),

  columnHelper.display({
    id: "actions",
    cell: (info) => <KirtanSaanjhDonationTableRowActions row={info.row} />,
    enableSorting: false,
    enableHiding: false,
  }),
];
