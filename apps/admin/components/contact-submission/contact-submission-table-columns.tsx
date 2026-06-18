"use client";

import { format } from "date-fns";
import { createColumnHelper } from "@tanstack/react-table";

import { Badge } from "@workspace/ui/components/badge";
import { DataTableColumnHeader } from "@/components/shared/data-table-column-header";

import { cn } from "@workspace/ui/lib/utils";
import { ContactSubmission } from "@workspace/types/inquiry";
import { bookingWorkflowStatuses } from "@/constants/shared/booking-workflow-statuses";
import { contactSubmissionColumnHeaderMaps } from "@/constants/contact-submission-column-headers";
import { ContactSubmissionWorkflowCell } from "@/components/contact-submission/contact-submission-workflow-cell";
import { ContactSubmissionTableRowActions } from "@/components/contact-submission/contact-submission-table-row-actions";

const columnHelper = createColumnHelper<ContactSubmission>();

const moduleBadgeClass: Record<string, string> = {
  CORE: "bg-blue-100 text-blue-800 border-blue-200",
  TAXATION: "bg-amber-100 text-amber-800 border-amber-200",
  TRAVEL: "bg-emerald-100 text-emerald-800 border-emerald-200",
  CONSULT: "bg-purple-100 text-purple-800 border-purple-200",
  EVENT: "bg-rose-100 text-rose-800 border-rose-200",
};

export const contactSubmissionTableColumns = [
  columnHelper.accessor("id", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={contactSubmissionColumnHeaderMaps}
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

  columnHelper.accessor("module", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={contactSubmissionColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      const value = info.getValue<string>();
      return (
        <Badge variant="outline" className={cn(moduleBadgeClass[value])}>
          {value}
        </Badge>
      );
    },
    enableSorting: false,
    enableHiding: false,
    filterFn: "equals",
  }),

  columnHelper.accessor("firstName", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={contactSubmissionColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return (
        <span className="truncate">
          {info.row.original.firstName} {info.row.original.lastName}
        </span>
      );
    },
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("email", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={contactSubmissionColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <span className="truncate">{info.getValue()}</span>;
    },
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("phone", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={contactSubmissionColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <span className="truncate">{info.getValue()}</span>;
    },
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("purpose", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={contactSubmissionColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <span className="truncate max-w-32">{info.getValue()}</span>;
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("workflow.status", {
    id: "workflow_status",
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={contactSubmissionColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return (
        <ContactSubmissionWorkflowCell
          contactSubmission={info.row.original}
        />
      );
    },
    enableSorting: false,
    enableHiding: true,
    filterFn: "equals",
  }),

  columnHelper.accessor("createdAt", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={contactSubmissionColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return (
        <span className="truncate">{format(info.getValue(), "PPp")}</span>
      );
    },
    enableSorting: true,
    enableHiding: true,
  }),

  columnHelper.display({
    id: "actions",
    cell: (info) => {
      return <ContactSubmissionTableRowActions row={info.row} />;
    },
    enableSorting: false,
    enableHiding: false,
  }),
];
