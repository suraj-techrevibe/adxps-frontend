"use client";

import React from "react";
import { format } from "date-fns";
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
import { TaxFilingTableRowActions } from "@/components/taxation/tax-filing-table-row-actions";

import { cn } from "@workspace/ui/lib/utils";
import { TaxFiling } from "@workspace/types/taxation";
import { bookingPaymentStatuses } from "@/constants/shared/booking-payment-statuses";
import { bookingWorkflowStatuses } from "@/constants/shared/booking-workflow-statuses";
import { bookingWorkflowStatusTransitions } from "@/constants/shared/booking-workflow-status-transitions";
import { bookingPaymentStatusTransitions } from "@/constants/shared/booking-payment-status-transitions";
import { taxFilingColumnHeaderMaps } from "@/constants/taxation/tax-filing-column-headers";
import {
  useUpdateTaxFilingWorkflowMutation,
  useUpdateTaxFilingPaymentMutation,
} from "@/store/api/taxation-api";

const columnHelper = createColumnHelper<TaxFiling>();

function WorkflowStatusCell({ row }: { row: Row<TaxFiling> }) {
  const [updateWorkflow, { isLoading }] = useUpdateTaxFilingWorkflowMutation();

  const currentStatus = row.original.workflow.status;
  const statusOption = bookingWorkflowStatuses.find(
    (item) => item.value === currentStatus
  );

  const allowedStatuses = React.useMemo(() => {
    const transitions = bookingWorkflowStatusTransitions[currentStatus];
    return bookingWorkflowStatuses.filter((s) =>
      transitions?.includes(s.value)
    );
  }, [currentStatus]);

  async function handleStatusChange(value: string) {
    if (value === currentStatus) return;
    try {
      await updateWorkflow({
        id: row.original.id,
        body: { status: value },
      }).unwrap();
      toast.success("Workflow status updated successfully");
    } catch {
      toast.error("Failed to update workflow status");
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild disabled={isLoading}>
        <div className="w-auto sm:w-28">
          <Badge
            variant="outline"
            className={cn(statusOption?.className, "cursor-pointer")}
          >
            {isLoading ? (
              <Spinner className="size-3" />
            ) : (
              statusOption?.label ?? "-"
            )}
          </Badge>
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-36">
        {allowedStatuses.map((option) => (
          <DropdownMenuItem
            key={option.value}
            disabled={option.value === currentStatus}
            onClick={() => handleStatusChange(option.value)}
          >
            {option.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function PaymentStatusCell({ row }: { row: Row<TaxFiling> }) {
  const [updatePayment, { isLoading }] = useUpdateTaxFilingPaymentMutation();

  const currentStatus = row.original.payment.status;
  const statusOption = bookingPaymentStatuses.find(
    (item) => item.value === currentStatus
  );

  const allowedStatuses = React.useMemo(() => {
    const transitions = bookingPaymentStatusTransitions[currentStatus];
    return bookingPaymentStatuses.filter((s) =>
      transitions?.includes(s.value)
    );
  }, [currentStatus]);

  async function handleStatusChange(value: string) {
    if (value === currentStatus) return;
    try {
      await updatePayment({
        id: row.original.id,
        body: { status: value },
      }).unwrap();
      toast.success("Payment status updated successfully");
    } catch {
      toast.error("Failed to update payment status");
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild disabled={isLoading}>
        <div className="w-auto sm:w-28">
          <Badge
            variant="outline"
            className={cn(statusOption?.className, "cursor-pointer")}
          >
            {isLoading ? (
              <Spinner className="size-3" />
            ) : (
              statusOption?.label ?? "-"
            )}
          </Badge>
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-36">
        {allowedStatuses.map((option) => (
          <DropdownMenuItem
            key={option.value}
            disabled={option.value === currentStatus}
            onClick={() => handleStatusChange(option.value)}
          >
            {option.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export const taxFilingTableColumns = [
  columnHelper.accessor("id", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={taxFilingColumnHeaderMaps}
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

  columnHelper.accessor("referenceNumber", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={taxFilingColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return (
        <div className="flex items-center gap-1">
          #{info.getValue<string>()}
        </div>
      );
    },
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("firstName", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={taxFilingColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return (
        <span className="truncate">{`${info.row.original.firstName} ${info.row.original.lastName}`}</span>
      );
    },
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("email", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={taxFilingColumnHeaderMaps}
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
        columnHeaderMaps={taxFilingColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <span className="truncate">{info.getValue()}</span>;
    },
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("workflow.status", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={taxFilingColumnHeaderMaps}
      />
    ),
    cell: (info) => <WorkflowStatusCell row={info.row} />,
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("payment.status", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={taxFilingColumnHeaderMaps}
      />
    ),
    cell: (info) => <PaymentStatusCell row={info.row} />,
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("createdAt", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={taxFilingColumnHeaderMaps}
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
      return <TaxFilingTableRowActions row={info.row} />;
    },
    enableSorting: false,
    enableHiding: false,
  }),
];
