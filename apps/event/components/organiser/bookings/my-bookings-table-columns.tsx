"use client";

import { format } from "date-fns";
import { createColumnHelper } from "@tanstack/react-table";

import { Badge } from "@workspace/ui/components/badge";
import { EventBooking, EventBookingPaymentStatusEnum } from "@workspace/types/event";

const columnHelper = createColumnHelper<EventBooking>();

const paymentStatusStyles: Record<string, string> = {
  [EventBookingPaymentStatusEnum.PAID]: "bg-green-100 text-green-800 border-green-200",
  [EventBookingPaymentStatusEnum.PENDING]: "bg-yellow-100 text-yellow-800 border-yellow-200",
  [EventBookingPaymentStatusEnum.FAILED]: "bg-red-100 text-red-800 border-red-200",
};

export const myBookingsColumns = [
  columnHelper.accessor("id", {
    header: "#",
    cell: (info) => (
      <div className="max-w-10 text-muted-foreground text-sm">
        {(info.row.index + 1).toString().padStart(2, "0")}
      </div>
    ),
    enableSorting: false,
  }),

  columnHelper.accessor("referenceNumber", {
    header: "Reference",
    cell: (info) => (
      <span className="font-mono text-sm font-medium">#{info.getValue()}</span>
    ),
    enableSorting: false,
  }),

  columnHelper.accessor("eventId", {
    header: "Event ID",
    cell: (info) => (
      <span className="text-xs text-muted-foreground truncate max-w-24 block">
        {info.getValue()}
      </span>
    ),
    enableSorting: false,
  }),

  columnHelper.accessor("customer.name", {
    header: "Customer",
    cell: (info) => <span className="whitespace-nowrap">{info.getValue()}</span>,
    enableSorting: false,
  }),

  columnHelper.accessor("customer.email", {
    header: "Email",
    cell: (info) => (
      <span className="text-sm text-muted-foreground">{info.getValue()}</span>
    ),
    enableSorting: false,
  }),

  columnHelper.accessor("customer.phone", {
    header: "Phone",
    cell: (info) => (
      <span className="text-sm whitespace-nowrap">{info.getValue()}</span>
    ),
    enableSorting: false,
  }),

  columnHelper.accessor("tickets", {
    header: "Tickets",
    cell: (info) => <span className="text-sm">{info.getValue().length}</span>,
    enableSorting: false,
  }),

  columnHelper.accessor("totalAmount", {
    header: "Amount",
    cell: (info) => (
      <span className="font-medium whitespace-nowrap">
        {info.row.original.currency ?? ""} {info.getValue()}
      </span>
    ),
  }),

  columnHelper.accessor("payment.method", {
    header: "Method",
    cell: (info) => <span className="text-sm capitalize">{info.getValue()}</span>,
    enableSorting: false,
  }),

  columnHelper.accessor("payment.status", {
    header: "Payment",
    cell: (info) => {
      const s = info.getValue();
      return (
        <Badge variant="outline" className={paymentStatusStyles[s] ?? ""}>
          {s.charAt(0) + s.slice(1).toLowerCase()}
        </Badge>
      );
    },
    enableSorting: false,
  }),

  columnHelper.accessor("createdAt", {
    header: "Booked At",
    cell: (info) => (
      <span className="text-sm whitespace-nowrap">
        {format(new Date(info.getValue()), "dd MMM yyyy")}
      </span>
    ),
  }),
];
