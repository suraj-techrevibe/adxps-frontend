"use client";

import { ColumnDef, createColumnHelper } from "@tanstack/react-table";

import { DataTableColumnHeader } from "@/components/shared/data-table-column-header";
import { RemitCurrencyTableRowActions } from "@/components/remit/remit-currency-table-row-actions";

import { RemitCurrency } from "@workspace/types/remit";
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
      return <span>{info.getValue()}</span>;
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
      return <span>{info.getValue()}</span>;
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
      return <span>{info.getValue()}</span>;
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
