"use client";

import React from "react";
import { format } from "date-fns";
import { UserCogIcon } from "lucide-react";
import { createColumnHelper, Row } from "@tanstack/react-table";

import { Badge } from "@workspace/ui/components/badge";
import { DataTableColumnHeader } from "@/components/shared/data-table-column-header";
import { EventBookingTableRowActions } from "@/components/event/event-booking-table-row-actions";

import { EventBooking, EventBookingPaymentStatusEnum, EventBookingTicketStatusEnum } from "@workspace/types/event";
import { eventBookingColumnHeaderMaps } from "@/constants/event/event-booking-column-headers";
import { eventBookingPaymentStatuses } from "@/constants/event/event-booking-payment-statuses";
import { eventBookingTicketStatuses } from "@/constants/event/event-booking-ticket-statuses";
import { eventBookingPaymentStatusTransitions } from "@/constants/event/event-booking-payment-status-transitions";
import { useChangeEventBookingPaymentByIdMutation } from "@/store/api/event-api";
import { toast } from "@workspace/ui/components/sonner";
import { Spinner } from "@workspace/ui/components/spinner";
import { cn } from "@workspace/ui/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@workspace/ui/components/tooltip";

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
      return <TicketStatusBubblesCell tickets={info.getValue()} />;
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

  columnHelper.accessor("netAmount", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={eventBookingColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      const booking = info.row.original;
      return (
        <span className="truncate">
          {booking.netAmount || booking.totalAmount}
        </span>
      );
    },
    enableSorting: true,
    enableHiding: false,
  }),

  columnHelper.display({
    id: "isFree",
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={eventBookingColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return (
        <div className="flex gap-1 flex-wrap">
          <Badge variant="outline">
            {info.row.original.totalAmount === 0 ? "Free" : "Paid"}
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
        columnHeaderMaps={eventBookingColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <PaymentStatusCell row={info.row} />;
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

function TicketStatusBubblesCell({
  tickets,
}: {
  tickets: EventBooking["tickets"];
}) {
  const statusBreakdown = React.useMemo(() => {
    const map = new Map<
      EventBookingTicketStatusEnum,
      { count: number; variantCounts: Record<string, number> }
    >();
    for (const ticket of tickets) {
      const entry = map.get(ticket.status) ?? { count: 0, variantCounts: {} };
      entry.count += 1;
      entry.variantCounts[ticket.variant] =
        (entry.variantCounts[ticket.variant] ?? 0) + 1;
      map.set(ticket.status, entry);
    }
    return eventBookingTicketStatuses
      .map((status) => ({
        status,
        count: map.get(status.value)?.count ?? 0,
        variantCounts: map.get(status.value)?.variantCounts ?? {},
      }))
      .filter((item) => item.count > 0);
  }, [tickets]);

  return (
    <TooltipProvider delayDuration={100}>
      <div className="flex items-center gap-1.5">
        {statusBreakdown.map(({ status, count, variantCounts }) => (
          <Tooltip key={status.value}>
            <TooltipTrigger asChild>
              <div className="flex items-center gap-1 cursor-default">
                <span
                  className={cn(
                    "size-3 rounded-full shrink-0",
                    status.className
                  )}
                />
                <span className="text-xs font-medium">{count}</span>
              </div>
            </TooltipTrigger>
            <TooltipContent side="top" className="space-y-0.5">
              <p className="font-medium">
                {status.label}: {count}
              </p>
              {Object.entries(variantCounts).map(
                ([variant, variantCount]) => (
                  <p key={variant} className="text-xs">
                    {variant}: {variantCount}
                  </p>
                )
              )}
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
}

function PaymentStatusCell({ row }: { row: Row<EventBooking> }) {
  const [changePayment, { isLoading }] =
    useChangeEventBookingPaymentByIdMutation();

  const currentStatus = row.original.payment.status;
  const statusOption = eventBookingPaymentStatuses.find(
    (item) => item.value === currentStatus
  );

  const allowedStatuses = React.useMemo(() => {
    const transitions =
      eventBookingPaymentStatusTransitions[currentStatus] ?? [];
    return eventBookingPaymentStatuses.filter(
      (s) =>
        transitions.includes(s.value as EventBookingPaymentStatusEnum) &&
        s.value !== currentStatus
    );
  }, [currentStatus]);

  async function handleStatusChange(value: string) {
    if (value === currentStatus) return;
    try {
      await changePayment({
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
      <DropdownMenuTrigger asChild disabled={isLoading || allowedStatuses.length === 0}>
        <span className="truncate">
          <Badge
            variant="default"
            className={cn(
              statusOption?.className,
              allowedStatuses.length > 0 && "cursor-pointer"
            )}
          >
            {isLoading ? <Spinner className="size-3" /> : statusOption?.label}
          </Badge>
        </span>
      </DropdownMenuTrigger>
      {allowedStatuses.length > 0 && (
        <DropdownMenuContent align="start" className="w-36">
          {allowedStatuses.map((option) => (
            <DropdownMenuItem
              key={option.value}
              onClick={() => handleStatusChange(option.value)}
            >
              {option.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      )}
    </DropdownMenu>
  );
}
