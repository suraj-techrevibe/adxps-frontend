"use client";

import React from "react";
import { createColumnHelper, Row } from "@tanstack/react-table";

import { Badge } from "@workspace/ui/components/badge";
import { DataTableColumnHeader } from "@/components/shared/data-table-column-header";
import { CareerTableRowActions } from "@/components/career/career-table-row-actions";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu";
import { Spinner } from "@workspace/ui/components/spinner";
import { toast } from "@workspace/ui/components/sonner";

import { cn } from "@workspace/ui/lib/utils";
import { Career, CareerStatusEnum } from "@workspace/types/career";
import { careerStatuses } from "@/constants/career/career-statuses";
import { careerColumnHeaderrMaps } from "@/constants/career/career-column-headers";
import { formatString } from "@workspace/utils/format-string";
import { format } from "date-fns";
import { useChangeCareerStatusMutation } from "@/store/api/career-api";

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
    cell: (info) => <CareerStatusCell row={info.row} />,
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

const careerStatusTransitions: Partial<Record<CareerStatusEnum, CareerStatusEnum[]>> = {
  [CareerStatusEnum.PUBLISHED]: [CareerStatusEnum.ARCHIVED],
  [CareerStatusEnum.ARCHIVED]: [CareerStatusEnum.PUBLISHED],
};

function CareerStatusCell({ row }: { row: Row<Career> }) {
  const [changeStatus, { isLoading }] = useChangeCareerStatusMutation();

  const currentStatus = row.original.status;
  const statusOption = careerStatuses.find((s) => s.value === currentStatus);
  const allowedTransitions = careerStatusTransitions[currentStatus] ?? [];

  async function handleStatusChange(status: CareerStatusEnum) {
    try {
      await changeStatus({ id: row.original.id, body: { status } }).unwrap();
      toast.success("Career status updated");
    } catch {
      toast.error("Failed to update career status");
    }
  }

  if (allowedTransitions.length === 0) {
    return (
      <Badge variant="outline" className={cn(statusOption?.className)}>
        {statusOption?.label ?? "-"}
      </Badge>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild disabled={isLoading}>
        <span>
          <Badge
            variant="outline"
            className={cn(statusOption?.className, "cursor-pointer")}
          >
            {isLoading ? <Spinner className="size-3" /> : statusOption?.label}
          </Badge>
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-36">
        {allowedTransitions.map((status) => {
          const option = careerStatuses.find((s) => s.value === status);
          return (
            <DropdownMenuItem key={status} onClick={() => handleStatusChange(status)}>
              {option?.label}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
