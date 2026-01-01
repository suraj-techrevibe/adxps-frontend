"use client";

import React from "react";
import { format } from "date-fns";
import { useParams } from "next/navigation";
import {
  CloudAlertIcon,
  EllipsisIcon,
  Loader2Icon,
  TicketXIcon,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@workspace/ui/components/empty";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/table";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu";
import { Badge } from "@workspace/ui/components/badge";
import { toast } from "@workspace/ui/components/sonner";
import { Button } from "@workspace/ui/components/button";
import { ClipboardItem } from "@/components/shared/clipboard-item";

import {
  useChangeEventTicketStatusByIdMutation,
  useGetEventBookingByIdQuery,
} from "@/store/api/event-api";
import { isObject } from "@workspace/utils/is-object";
import { formatString } from "@workspace/utils/format-string";
import { getCurrencySymbol } from "@workspace/utils/get-currency-symbol";
import { eventTicketStatuses } from "@/constants/event/event-ticket-statuses";
import { eventBookingPaymentStatuses } from "@/constants/event/event-booking-payment-statuses";

export function EventBookingDetail() {
  const params = useParams<{ eventBookingId: string }>();

  const {
    data: eventBookingInfo,
    isLoading,
    isSuccess,
  } = useGetEventBookingByIdQuery(params.eventBookingId);
  const [changeEventTicketStatus] = useChangeEventTicketStatusByIdMutation();

  async function handleChangeEventTicketStatus(id: string, status: string) {
    try {
      const payload = {
        id,
        body: {
          status,
        },
      };
      await changeEventTicketStatus(payload).unwrap();
      toast.success("Change ticket status successfully");
    } catch {
      toast.error("Failed to change ticket status");
    }
  }

  if (isLoading) {
    return (
      <div className="w-full py-12 flex justify-center items-center">
        <Loader2Icon className="size-5 animate-spin" />
      </div>
    );
  }

  if (!isSuccess) {
    return (
      <div className="flex flex-col gap-2 items-center justify-center py-12">
        <CloudAlertIcon className="size-10" />

        <div className="text-center">
          <h3 className="font-bold text-xl">Unable to load event booking</h3>
          <p className="text-sm text-muted-foreground max-w-md">
            The specified event booking could not be found. Please verify that
            the event booking ID is correct and try again.
          </p>
        </div>
      </div>
    );
  }

  const paymentStatusOption = eventBookingPaymentStatuses.find(
    (opt) => opt.value === eventBookingInfo.payment.status
  );

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
      <div className="flex flex-col gap-4 col-span-1 lg:col-span-2">
        <Card className="gap-4">
          <CardHeader>
            <CardTitle>Transaction Details</CardTitle>
          </CardHeader>

          <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                Reference Number
              </label>
              <ClipboardItem text={eventBookingInfo.referenceNumber} />
            </div>

            <div>
              <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                Event ID
              </label>
              <ClipboardItem text={eventBookingInfo.eventId} />
            </div>

            {!eventBookingInfo.createdBy && (
              <div>
                <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                  Session ID
                </label>
                <ClipboardItem text={eventBookingInfo.sessionId} />
              </div>
            )}

            {!eventBookingInfo.createdBy && (
              <div>
                <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                  Payment Intent ID
                </label>
                <ClipboardItem text={eventBookingInfo.paymentIntentId} />
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                Created At
              </label>
              <p className="text-xs border px-3 py-2 rounded-lg">
                {format(eventBookingInfo.createdAt, "dd MMM yyyy, hh:mm aa")}
              </p>
            </div>

            <div>
              <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                Expires At
              </label>
              <p className="text-xs border px-3 py-2 rounded-lg">
                {format(eventBookingInfo.expiredAt, "dd MMM yyyy, hh:mm aa")}
              </p>
            </div>

            {isObject(eventBookingInfo.createdBy) && (
              <div>
                <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                  Booked by
                </label>
                <p className="text-xs border px-3 py-2 rounded-lg">
                  {eventBookingInfo.createdBy.email ?? ""}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="gap-2">
          <CardHeader>
            <CardTitle>Tickets ({eventBookingInfo.tickets.length})</CardTitle>
          </CardHeader>

          <CardContent className="flex flex-col gap-2">
            {eventBookingInfo.tickets.length === 0 ? (
              <Empty>
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <TicketXIcon />
                  </EmptyMedia>
                  <EmptyTitle>No Tickets Found</EmptyTitle>
                  <EmptyDescription>
                    There are currently no tickets to display. (The associated
                    event must be free.)
                  </EmptyDescription>
                </EmptyHeader>
              </Empty>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Ticket Id</TableHead>
                    <TableHead>Variant</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {eventBookingInfo.tickets.map((ticket) => {
                    const ticketStatusOption = eventTicketStatuses.find(
                      (opt) => opt.value === ticket.status
                    );

                    return (
                      <TableRow key={ticket.id}>
                        <TableCell className="font-medium">
                          {ticket.id}
                        </TableCell>
                        <TableCell>{ticket.variant}</TableCell>
                        <TableCell>{ticket.price}</TableCell>
                        <TableCell>
                          <Badge
                            variant="default"
                            className={ticketStatusOption?.className}
                          >
                            {ticketStatusOption?.label}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button
                                variant="ghost"
                                className="flex h-8 w-8 p-0 data-[state=open]:bg-muted"
                              >
                                <EllipsisIcon className="h-4 w-4" />
                                <span className="sr-only">Open menu</span>
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-36">
                              <DropdownMenuLabel>
                                Change Status
                              </DropdownMenuLabel>
                              <DropdownMenuGroup>
                                {eventTicketStatuses.map((option) => {
                                  return (
                                    <DropdownMenuCheckboxItem
                                      key={option.value}
                                      checked={ticket.status === option.value}
                                      onCheckedChange={(value) =>
                                        value &&
                                        handleChangeEventTicketStatus(
                                          ticket.id,
                                          option.value
                                        )
                                      }
                                    >
                                      {option.label}
                                    </DropdownMenuCheckboxItem>
                                  );
                                })}
                              </DropdownMenuGroup>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col gap-4">
        <Card className="gap-4">
          <CardHeader>
            <CardTitle>Customer</CardTitle>
          </CardHeader>

          <CardContent className="flex flex-col gap-3">
            <div>
              <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                Name
              </p>
              <p className="font-semibold text-sm">
                {eventBookingInfo.customer.name}
              </p>
            </div>

            <div>
              <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                Email
              </p>
              <p className="font-semibold text-sm">
                {eventBookingInfo.customer.email}
              </p>
            </div>

            <div>
              <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                Phone
              </p>
              <p className="font-semibold text-sm">
                {eventBookingInfo.customer.phone}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="gap-4">
          <CardHeader>
            <CardTitle>Payment Details</CardTitle>
          </CardHeader>

          <CardContent className="flex flex-col gap-2">
            <div>
              <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                Total Amount
              </p>
              <p className="text-sm font-semibold">
                {eventBookingInfo.currency
                  ? `${getCurrencySymbol(eventBookingInfo.currency)}
                ${eventBookingInfo.totalAmount}`
                  : "-"}
              </p>
            </div>

            <div>
              <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                Total Booking Fee
              </p>
              <p className="text-sm font-semibold">
                {eventBookingInfo.currency
                  ? `${getCurrencySymbol(eventBookingInfo.currency)}
                ${eventBookingInfo.totalBookingFee}`
                  : "-"}
              </p>
            </div>

            <div>
              <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                Payment Method
              </p>
              <p className="text-sm font-semibold">
                {formatString(eventBookingInfo.payment.method, "titleCase")}
              </p>
            </div>

            <div>
              <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                Payment Status
              </p>
              <Badge
                variant="default"
                className={paymentStatusOption?.className}
              >
                {paymentStatusOption?.label}
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
