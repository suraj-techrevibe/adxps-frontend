"use client";

import { format } from "date-fns";
import { ColumnDef, createColumnHelper } from "@tanstack/react-table";

import { Badge } from "@/components/ui/badge";
import { DataTableColumnHeader } from "@/components/ui/data-table-column-header";
import { EventBookingTableRowActions } from "@/components/event/event-booking-table-row-actions";

import { EventBooking } from "@/types/event";
import { formatString } from "@/helpers/format-string";
import { eventBookingColumnHeaderrMaps } from "@/constants/event/event-booking-column-headers";
import { eventBookingPaymentStatuses } from "@/constants/event/event-booking-payment-statuses";
import { ShieldUserIcon } from "lucide-react";

const columnHelper = createColumnHelper<EventBooking>();

export const eventBookingTableColumns: ColumnDef<EventBooking, any>[] = [
  columnHelper.accessor("id", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={eventBookingColumnHeaderrMaps}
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
        columnHeaderMaps={eventBookingColumnHeaderrMaps}
      />
    ),
    cell: (info) => {
      return (
        <div className="flex items-center gap-1">
          #{info.getValue<string>()}
          {info.row.original.createdBy && (
            <ShieldUserIcon className="size-4.5 text-primary" />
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
        columnHeaderMaps={eventBookingColumnHeaderrMaps}
      />
    ),
    cell: (info) => {
      return <span className="truncate">#{info.getValue<string>()}</span>;
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("customer", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={eventBookingColumnHeaderrMaps}
      />
    ),
    cell: (info) => {
      return <span className="truncate">{info.getValue().email}</span>;
    },
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("tickets", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={eventBookingColumnHeaderrMaps}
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
        columnHeaderMaps={eventBookingColumnHeaderrMaps}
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
        columnHeaderMaps={eventBookingColumnHeaderrMaps}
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
        columnHeaderMaps={eventBookingColumnHeaderrMaps}
      />
    ),
    cell: (info) => {
      const option = eventBookingPaymentStatuses.find(
        (opt) => opt.value === info.getValue<string>()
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
        columnHeaderMaps={eventBookingColumnHeaderrMaps}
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
      return <EventBookingTableRowActions row={info.row} />;
    },
    enableSorting: false,
    enableHiding: false,
  }),
];
