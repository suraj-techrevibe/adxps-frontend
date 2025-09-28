"use client";

import { format } from "date-fns";
import { ColumnDef, createColumnHelper } from "@tanstack/react-table";

import { User } from "@/types/user";
import { Badge } from "@/components/ui/badge";
import { formatString } from "@/helpers/format-string";
import { userColumnHeaderMaps } from "@/constants/user/user-column-headers";
import { UserTableRowActions } from "@/components/user/user-table-row-actions";
import { DataTableColumnHeader } from "@/components/ui/data-table-column-header";

const columnHelper = createColumnHelper<User>();

export const userTableColumns: ColumnDef<User, any>[] = [
  columnHelper.accessor("id", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={userColumnHeaderMaps}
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

  columnHelper.accessor("name", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={userColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <span className="truncate">{info.getValue()}</span>;
    },
    enableSorting: true,
    enableHiding: true,
  }),

  columnHelper.accessor("email", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={userColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <span className="truncate">{info.getValue()}</span>;
    },
    enableSorting: true,
    enableHiding: false,
  }),

  columnHelper.accessor("role", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={userColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return (
        <Badge variant="outline" className="capitalize">
          {formatString(info.getValue<string>(), "titleCase")}
        </Badge>
      );
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("isEmailVerified", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={userColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <span>{info.getValue() ? "Verified" : "Unverified"}</span>;
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("createdAt", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={userColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <span>{format(info.getValue(), "dd MMM, yyyy")}</span>;
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.display({
    id: "actions",
    cell: (info) => {
      return <UserTableRowActions row={info.row} />;
    },
    enableSorting: false,
    enableHiding: false,
  }),
];
