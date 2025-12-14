"use client";

import { createColumnHelper } from "@tanstack/react-table";

import { Badge } from "@workspace/ui/components/badge";
import { DataTableColumnHeader } from "@/components/shared/data-table-column-header";
import { CareerTableRowActions } from "@/components/career/career-table-row-actions";

import { cn } from "@workspace/ui/lib/utils";
import { Career } from "@workspace/types/career";
import { careerStatuses } from "@/constants/career/career-statuses";
import { careerColumnHeaderrMaps } from "@/constants/career/career-column-headers";
import { formatString } from "@workspace/utils/format-string";
import { format } from "date-fns";

const columnHelper = createColumnHelper<Career>();

export const careerTableColumns = [
  columnHelper.accessor("id", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={careerColumnHeaderrMaps}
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

  columnHelper.accessor("title", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={careerColumnHeaderrMaps}
      />
    ),
    cell: (info) => {
      return <p className="text-wrap line-clamp-2">{info.getValue()}</p>;
    },
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("department", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={careerColumnHeaderrMaps}
      />
    ),
    cell: (info) => {
      return (
        <Badge variant="outline">
          {formatString(info.getValue<string>(), "titleCase")}
        </Badge>
      );
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("employmentType", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={careerColumnHeaderrMaps}
      />
    ),
    cell: (info) => {
      return (
        <Badge variant="outline">
          {formatString(info.getValue<string>(), "titleCase")}
        </Badge>
      );
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("experienceLevel", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={careerColumnHeaderrMaps}
      />
    ),
    cell: (info) => {
      return (
        <Badge variant="outline">
          {formatString(info.getValue<string>(), "titleCase")}
        </Badge>
      );
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("deadline", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={careerColumnHeaderrMaps}
      />
    ),
    cell: (info) => {
      return <span className="truncate">{format(info.getValue(), "PPp")}</span>;
    },
    enableSorting: true,
    enableHiding: true,
  }),

  columnHelper.accessor("status", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={careerColumnHeaderrMaps}
      />
    ),
    cell: (info) => {
      const status = careerStatuses.find(
        (item) => item.value === info.getValue<string>()
      );

      return (
        <div className="w-auto sm:w-28">
          <Badge variant="outline" className={cn(status?.className)}>
            {status?.label ?? "-"}
          </Badge>
        </div>
      );
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.display({
    id: "actions",
    cell: (info) => {
      return <CareerTableRowActions row={info.row} />;
    },
    enableSorting: false,
    enableHiding: false,
  }),
];
