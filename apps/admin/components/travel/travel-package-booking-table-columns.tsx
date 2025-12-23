"use client";

import { format } from "date-fns";
import { createColumnHelper } from "@tanstack/react-table";

import { Badge } from "@workspace/ui/components/badge";
import { DataTableColumnHeader } from "@/components/shared/data-table-column-header";
import { TravelPackageBookingTableRowActions } from "@/components/travel/travel-package-booking-table-row-actions";

import { cn } from "@workspace/ui/lib/utils";
import { TravelPackageBooking } from "@workspace/types/travel";
import { bookingPaymentStatuses } from "@/constants/shared/booking-payment-statuses";
import { bookingWorkflowStatuses } from "@/constants/shared/booking-workflow-statuses";
import { travelPackageBookingColumnHeaderMaps } from "@/constants/travel/travel-package-booking-column-headers";

const columnHelper = createColumnHelper<TravelPackageBooking>();

export const travelPackageBookingTableColumns = [
  columnHelper.accessor("id", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={travelPackageBookingColumnHeaderMaps}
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
        columnHeaderMaps={travelPackageBookingColumnHeaderMaps}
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
        columnHeaderMaps={travelPackageBookingColumnHeaderMaps}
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
        columnHeaderMaps={travelPackageBookingColumnHeaderMaps}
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
        columnHeaderMaps={travelPackageBookingColumnHeaderMaps}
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
        columnHeaderMaps={travelPackageBookingColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      const status = bookingWorkflowStatuses.find(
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

  columnHelper.accessor("payment.status", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={travelPackageBookingColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      const status = bookingPaymentStatuses.find(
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

  columnHelper.accessor("createdAt", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={travelPackageBookingColumnHeaderMaps}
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
      return <TravelPackageBookingTableRowActions row={info.row} />;
    },
    enableSorting: false,
    enableHiding: false,
  }),
];
