"use client";

import { format } from "date-fns";
import { createColumnHelper } from "@tanstack/react-table";

import { Badge } from "@workspace/ui/components/badge";
import { DataTableColumnHeader } from "@/components/shared/data-table-column-header";
import { LoanInquiryTableRowActions } from "@/components/taxation/loan-inquiry-table-row-actions";

import { LoanInquiry } from "@workspace/types/taxation";
import { bookingWorkflowStatuses } from "@/constants/shared/booking-workflow-statuses";
import { loanInquiryColumnHeaderMaps } from "@/constants/taxation/loan-inquiry-column-headers";
import { LoanInquiryWorkflowCell } from "@/components/taxation/loan-inquiry-workflow-cell";

const columnHelper = createColumnHelper<LoanInquiry>();

export const loanInquiryTableColumns = [
  columnHelper.accessor("id", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={loanInquiryColumnHeaderMaps}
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
        columnHeaderMaps={loanInquiryColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <span className="truncate">{info.getValue()}</span>;
    },
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("email", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={loanInquiryColumnHeaderMaps}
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
        columnHeaderMaps={loanInquiryColumnHeaderMaps}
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
        columnHeaderMaps={loanInquiryColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      const value = info.getValue<string>();
      return (
        <Badge variant="outline">
          {value === "consultation" ? "Consultation" : "Loan Category"}
        </Badge>
      );
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("loanType", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={loanInquiryColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <span className="truncate">{info.getValue() ?? "-"}</span>;
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("loanAmount", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={loanInquiryColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      const value = info.getValue<number | null>();
      return (
        <span className="truncate">
          {value != null
            ? new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
                maximumFractionDigits: 0,
              }).format(value)
            : "-"}
        </span>
      );
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("workflow.status", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={loanInquiryColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <LoanInquiryWorkflowCell loanInquiry={info.row.original} />;
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("createdAt", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={loanInquiryColumnHeaderMaps}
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
      return <LoanInquiryTableRowActions row={info.row} />;
    },
    enableSorting: false,
    enableHiding: false,
  }),
];
