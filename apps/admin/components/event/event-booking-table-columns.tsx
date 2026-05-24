"use client";

import { format } from "date-fns";
import { UserCogIcon } from "lucide-react";
import { createColumnHelper } from "@tanstack/react-table";

import { Badge } from "@workspace/ui/components/badge";
import { DataTableColumnHeader } from "@/components/shared/data-table-column-header";
import { EventBookingTableRowActions } from "@/components/event/event-booking-table-row-actions";

import { EventBooking } from "@workspace/types/event";
import { formatString } from "@workspace/utils/format-string";
import { eventBookingColumnHeaderMaps } from "@/constants/event/event-booking-column-headers";
import { eventBookingPaymentStatuses } from "@/constants/event/event-booking-payment-statuses";

const columnHelper = createColumnHelper<EventBooking>();

export const eventBookingTableColumns = [
  columnHelper.accessor("id", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={eventBookingColumnHeaderMaps}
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
        columnHeaderMaps={eventBookingColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return (
        <div className="flex items-center gap-1">
          #{info.getValue<string>()}
          {info.row.original.isAdminBooking && (
            <UserCogIcon className="size-4.5 text-primary" />
          )}
        </div>
      );
    },
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("eventId", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={eventBookingColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <span className="truncate">#{info.getValue<string>()}</span>;
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("customer.name", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={eventBookingColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <span className="truncate">{info.getValue()}</span>;
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("customer.email", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={eventBookingColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <span className="truncate">{info.getValue()}</span>;
    },
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("customer.phone", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={eventBookingColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <span className="truncate">{info.getValue()}</span>;
    },
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("tickets", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={eventBookingColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <span className="truncate">{info.getValue().length}</span>;
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("totalAmount", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={eventBookingColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <span className="truncate">{info.getValue()}</span>;
    },
    enableSorting: true,
    enableHiding: false,
  }),

  columnHelper.accessor("payment.method", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={eventBookingColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return (
        <span className="truncate">
          {formatString(info.getValue(), "titleCase")}
        </span>
      );
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("payment.status", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={eventBookingColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      const option = eventBookingPaymentStatuses.find(
        (opt) => opt.value === info.getValue<string>(),
      );

      return (
        <span className="truncate">
          <Badge variant="default" className={option?.className}>
            {option?.label}
          </Badge>
        </span>
      );
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("createdAt", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={eventBookingColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <span className="truncate">{format(info.getValue(), "PPp")}</span>;
    },
    enableSorting: true,
    enableHiding: true,
  }),

  columnHelper.display({
    id: "ticketVariant",
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.display({
    id: "actions",
    cell: (info) => {
      return <EventBookingTableRowActions row={info.row} />;
    },
    enableSorting: false,
    enableHiding: false,
  }),
];
