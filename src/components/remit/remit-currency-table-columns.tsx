"use client";

import { ColumnDef, createColumnHelper } from "@tanstack/react-table";

import { RemitCurrency } from "@/types/remit";
import { DataTableColumnHeader } from "@/components/ui/data-table-column-header";
import { RemitCurrencyTableRowActions } from "./remit-currency-table-row-actions";
import { remitCurrencyColumnHeaderrMaps } from "@/constants/remit/remit-currency-column-headers";

const columnHelper = createColumnHelper<RemitCurrency>();

export const remitCurrencyTableColumns: ColumnDef<RemitCurrency, any>[] = [
  columnHelper.accessor("id", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={remitCurrencyColumnHeaderrMaps}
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
        columnHeaderMaps={remitCurrencyColumnHeaderrMaps}
      />
    ),
    cell: (info) => {
      return <span className="truncate font-medium">{info.getValue()}</span>;
    },
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("rate", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={remitCurrencyColumnHeaderrMaps}
      />
    ),
    cell: (info) => {
      return <span className="truncate font-medium">{info.getValue()}</span>;
    },
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("fee", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={remitCurrencyColumnHeaderrMaps}
      />
    ),
    cell: (info) => {
      return <span className="truncate font-medium">{info.getValue()}</span>;
    },
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("countryCode", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={remitCurrencyColumnHeaderrMaps}
      />
    ),
    cell: (info) => {
      return <span className="truncate font-medium">{info.getValue()}</span>;
    },
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.display({
    id: "actions",
    cell: (info) => {
      return <RemitCurrencyTableRowActions rowId={info.row.getValue("id")} />;
    },
    enableSorting: false,
    enableHiding: false,
  }),
];
