"use client";

import { format } from "date-fns";
import { createColumnHelper } from "@tanstack/react-table";

import { Badge } from "@workspace/ui/components/badge";
import { DataTableColumnHeader } from "@/components/shared/data-table-column-header";
import { LoyaltyTransactionTableRowActions } from "@/components/loyalty/loyalty-transaction-table-row-actions";

import { cn } from "@workspace/ui/lib/utils";
import { ModifiedLoyaltyTransaction } from "@workspace/types/loyalty";
import { loyaltyTransactionTypes } from "@/constants/loyalty/loyalty-transaction-types";
import { loyaltyTransactionColumnHeaderMaps } from "@/constants/loyalty/loyalty-transaction-column-headers";
import { loyaltyTransactionSources } from "@/constants/loyalty/loyalty-transaction-sources";

const columnHelper = createColumnHelper<ModifiedLoyaltyTransaction>();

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

  columnHelper.accessor("user", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={loyaltyTransactionColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <span className="truncate">{info.getValue().email}</span>;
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
      const item = loyaltyTransactionTypes.find(
        (item) => item.value === info.getValue<string>()
      );

      return (
        <Badge variant="outline" className={cn(item?.className)}>
          {item?.label ?? "-"}
        </Badge>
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
      const item = loyaltyTransactionSources.find(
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
    enableSorting: false,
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
