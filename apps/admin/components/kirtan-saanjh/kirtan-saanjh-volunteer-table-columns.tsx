"use client";

import React from "react";
import { createColumnHelper, Row } from "@tanstack/react-table";

import { Badge } from "@workspace/ui/components/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu";
import { Spinner } from "@workspace/ui/components/spinner";
import { toast } from "@workspace/ui/components/sonner";
import { DataTableColumnHeader } from "@/components/shared/data-table-column-header";
import { KirtanSaanjhVolunteerTableRowActions } from "@/components/kirtan-saanjh/kirtan-saanjh-volunteer-table-row-actions";
import { cn } from "@workspace/ui/lib/utils";
import { KirtanSaanjhVolunteer, BookingWorkflowStatusEnum } from "@workspace/types/kirtan-saanjh";
import { kirtanSaanjhWorkflowStatuses } from "@/constants/kirtan-saanjh/kirtan-saanjh-statuses";
import { kirtanSaanjhColumnHeaderMaps } from "@/constants/kirtan-saanjh/kirtan-saanjh-column-headers";
import { useUpdateKirtanSaanjhVolunteerWorkflowMutation } from "@/store/api/kirtan-saanjh-api";

const columnHelper = createColumnHelper<KirtanSaanjhVolunteer>();

const workflowTransitions: Partial<Record<BookingWorkflowStatusEnum, BookingWorkflowStatusEnum[]>> = {
  [BookingWorkflowStatusEnum.SUBMITTED]: [
    BookingWorkflowStatusEnum.IN_PROGRESS,
    BookingWorkflowStatusEnum.ON_HOLD,
    BookingWorkflowStatusEnum.COMPLETED,
    BookingWorkflowStatusEnum.CANCELLED,
  ],
  [BookingWorkflowStatusEnum.IN_PROGRESS]: [
    BookingWorkflowStatusEnum.ON_HOLD,
    BookingWorkflowStatusEnum.COMPLETED,
    BookingWorkflowStatusEnum.CANCELLED,
  ],
  [BookingWorkflowStatusEnum.ON_HOLD]: [
    BookingWorkflowStatusEnum.IN_PROGRESS,
    BookingWorkflowStatusEnum.COMPLETED,
    BookingWorkflowStatusEnum.CANCELLED,
  ],
  [BookingWorkflowStatusEnum.COMPLETED]: [
    BookingWorkflowStatusEnum.CANCELLED,
  ],
  [BookingWorkflowStatusEnum.CANCELLED]: [],
};

function WorkflowStatusCell({ row }: { row: Row<KirtanSaanjhVolunteer> }) {
  const [updateWorkflow, { isLoading }] = useUpdateKirtanSaanjhVolunteerWorkflowMutation();

  const currentStatus = row.original.workflow.status;
  const statusOption = kirtanSaanjhWorkflowStatuses.find(
    (s) => s.value === currentStatus
  );
  const allowedTransitions = workflowTransitions[currentStatus] ?? [];

  async function handleStatusChange(status: BookingWorkflowStatusEnum) {
    try {
      await updateWorkflow({
        id: row.original.id,
        body: { status },
      }).unwrap();
      toast.success("Volunteer workflow status updated");
    } catch {
      toast.error("Failed to update workflow status");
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
          const option = kirtanSaanjhWorkflowStatuses.find(
            (s) => s.value === status
          );
          return (
            <DropdownMenuItem
              key={status}
              onClick={() => handleStatusChange(status)}
            >
              {option?.label}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export const kirtanSaanjhVolunteerTableColumns = [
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

  columnHelper.accessor("firstName", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={kirtanSaanjhColumnHeaderMaps}
      />
    ),
    cell: (info) => (
      <p className="text-wrap line-clamp-2">{info.getValue()}</p>
    ),
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("email", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={kirtanSaanjhColumnHeaderMaps}
      />
    ),
    cell: (info) => (
      <p className="text-wrap line-clamp-2">{info.getValue()}</p>
    ),
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("contactNumber", {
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

  columnHelper.accessor("helpArea", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={kirtanSaanjhColumnHeaderMaps}
      />
    ),
    cell: (info) => <p className="text-wrap line-clamp-2">{info.getValue()}</p>,
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("workflow", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={kirtanSaanjhColumnHeaderMaps}
      />
    ),
    cell: (info) => <WorkflowStatusCell row={info.row} />,
    enableSorting: false,
    enableHiding: true,
    filterFn: (row, id, value) => {
      const wf = row.getValue(id) as { status: string } | undefined;
      return value.includes(wf?.status ?? "");
    },
    meta: {
      filterKey: "workflow_status",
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
    cell: (info) => <KirtanSaanjhVolunteerTableRowActions row={info.row} />,
    enableSorting: false,
    enableHiding: false,
  }),
];
