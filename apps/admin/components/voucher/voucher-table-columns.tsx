"use client";

import { format } from "date-fns";
import { createColumnHelper } from "@tanstack/react-table";

import { Badge } from "@workspace/ui/components/badge";
import { VoucherTableRowActions } from "@/components/voucher/voucher-table-row-actions";
import { DataTableColumnHeader } from "@/components/shared/data-table-column-header";

import { cn } from "@workspace/ui/lib/utils";
import { Voucher } from "@workspace/types/voucher";
import { voucherStatuses } from "@/constants/voucher/voucher-statuses";
import { getCurrencySymbol } from "@workspace/utils/get-currency-symbol";
import { voucherColumnHeaderMaps } from "@/constants/voucher/voucher-column-headers";

const columnHelper = createColumnHelper<Voucher>();

export const voucherTableColumns = [
  columnHelper.accessor("id", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={voucherColumnHeaderMaps}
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

  columnHelper.accessor("code", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={voucherColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <span className="truncate">{info.getValue()}</span>;
    },
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("amount", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={voucherColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return (
        <span className="truncate">
          {`${getCurrencySymbol(info.row.original.currency)}${info.getValue()}`}
        </span>
      );
    },
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("pointsUsed", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={voucherColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <span className="truncate">{info.getValue()}</span>;
    },
    enableSorting: true,
    enableHiding: false,
  }),

  columnHelper.accessor("userId", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={voucherColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <span className="truncate">{info.getValue()}</span>;
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("status", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={voucherColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      const item = voucherStatuses.find(
        (item) => item.value === info.getValue<string>()
      );

      return (
        <div className="w-auto sm:w-28">
          <Badge variant="outline" className={cn(item?.className)}>
            {item?.label ?? "-"}
          </Badge>
        </div>
      );
    },
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("expiresAt", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={voucherColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <span>{format(info.getValue(), "PPp")}</span>;
    },
    enableSorting: true,
    enableHiding: false,
  }),

  columnHelper.accessor("createdAt", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={voucherColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <span>{format(info.getValue(), "PPp")}</span>;
    },
    enableSorting: true,
    enableHiding: true,
  }),

  columnHelper.accessor("updatedAt", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={voucherColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <span>{format(info.getValue(), "PPp")}</span>;
    },
    enableSorting: true,
    enableHiding: true,
  }),

  columnHelper.display({
    id: "actions",
    cell: (info) => {
      return <VoucherTableRowActions row={info.row} />;
    },
    enableSorting: false,
    enableHiding: false,
  }),
];
