"use client";

import { createColumnHelper } from "@tanstack/react-table";

import { Badge } from "@workspace/ui/components/badge";
import { DataTableColumnHeader } from "@/components/shared/data-table-column-header";
import { LoyaltyTransactionTableRowActions } from "@/components/loyalty/loyalty-transaction-table-row-actions";

import { cn } from "@workspace/ui/lib/utils";
import { LoyaltyTransaction } from "@workspace/types/loyalty";
import { loyaltyTransactionColumnHeaderMaps } from "@/constants/loyalty/loyalty-transaction-column-headers";
import { LoyaltyTransactionTypes } from "@/constants/loyalty/loyalty-transaction-types";
import { LoyaltyTransactionSources } from "@/constants/loyalty/loyalty-transaction-sources";
import { format } from "date-fns";

const columnHelper = createColumnHelper<LoyaltyTransaction>();

export const loyaltyTransactionTableColumns = [
  columnHelper.accessor("id", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={loyaltyTransactionColumnHeaderMaps}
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

  columnHelper.accessor("userId", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={loyaltyTransactionColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <span className="truncate">{info.getValue()}</span>;
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("transactionType", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={loyaltyTransactionColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      const item = LoyaltyTransactionTypes.find(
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

  columnHelper.accessor("points", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={loyaltyTransactionColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <span className="truncate">{info.getValue()}</span>;
    },
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("source", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={loyaltyTransactionColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      const item = LoyaltyTransactionSources.find(
        (item) => item.value === info.getValue<string>()
      );

      return <span className="truncate">{item?.label ?? "-"}</span>;
    },
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("referenceId", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={loyaltyTransactionColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <span className="truncate">{info.getValue()}</span>;
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("createdAt", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={loyaltyTransactionColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <span className="truncate">{format(info.getValue(), "PPp")}</span>;
    },
    enableSorting: true,
    enableHiding: true,
  }),

  columnHelper.display({
    id: "actions",
    cell: (info) => {
      return <LoyaltyTransactionTableRowActions row={info.row} />;
    },
    enableSorting: false,
    enableHiding: false,
  }),
];
