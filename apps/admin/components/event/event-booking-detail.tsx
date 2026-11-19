"use client";

import {
  AlertCircleIcon,
  ArrowUpRightIcon,
  CloudAlertIcon,
  EllipsisIcon,
  Loader2Icon,
  TicketXIcon,
} from "lucide-react";
import React from "react";
import Link from "next/link";
import { format } from "date-fns";
import { useParams } from "next/navigation";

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
import { Alert, AlertTitle } from "@workspace/ui/components/alert";
import { ClipboardItem } from "@/components/shared/clipboard-item";

import {
  useChangeEventTicketStatusByIdMutation,
  useGetEventBookingByIdQuery,
} from "@/store/api/event-api";
import { EventBooking } from "@workspace/types/event";
import { isObject } from "@workspace/utils/is-object";
import { formatString } from "@workspace/utils/format-string";
import { getCurrencySymbol } from "@workspace/utils/get-currency-symbol";
import { eventBookingTicketStatuses } from "@/constants/event/event-booking-ticket-statuses";
import { eventBookingPaymentStatuses } from "@/constants/event/event-booking-payment-statuses";
import { eventBookingTicketStatusTransitions } from "@/constants/event/event-booking-ticket-status-transitions.ts";

export function EventBookingDetail() {
  const params = useParams<{ eventBookingId: string }>();

  const {
    data: eventBookingInfo,
    isLoading,
    isSuccess,
  } = useGetEventBookingByIdQuery(params.eventBookingId);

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

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
      <div className="flex flex-col gap-4 col-span-1 lg:col-span-2">
        {eventBookingInfo.userId && (
          <Alert variant="default">
            <AlertCircleIcon />
            <AlertTitle className="line-clamp-none">
              {eventBookingInfo.isAdminBooking
                ? "The following booking was created by an admin user."
                : "The following booking was created from a logged-in user account."}

              <Link
                href={`/users/${isObject(eventBookingInfo.userId) ? eventBookingInfo.userId.id : eventBookingInfo.userId}`}
                prefetch={false}
              >
                <Button size="sm" variant="link" className="py-0 px-0.5 h-auto">
                  View user <ArrowUpRightIcon />
                </Button>
              </Link>
            </AlertTitle>
          </Alert>
        )}

        <TransactionDetailCard eventBookingInfo={eventBookingInfo} />
        <TicketDetailCard eventBookingInfo={eventBookingInfo} />
      </div>

      <div className="flex flex-col gap-4">
        <CustomerInfoCard eventBookingInfo={eventBookingInfo} />
        <PaymentInfoCard eventBookingInfo={eventBookingInfo} />
      </div>
    </div>
  );
}

function TransactionDetailCard({
  eventBookingInfo,
}: {
  eventBookingInfo: EventBooking;
}) {
  return (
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

        <div>
          <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
            Session ID
          </label>
          <ClipboardItem text={eventBookingInfo.sessionId} />
        </div>

        <div>
          <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
            Payment Intent ID
          </label>
          <ClipboardItem text={eventBookingInfo.paymentIntentId} />
        </div>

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
      </CardContent>
    </Card>
  );
}

function TicketDetailCard({
  eventBookingInfo,
}: {
  eventBookingInfo: EventBooking;
}) {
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

  return (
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
                There are currently no tickets to display. (The associated event
                must be free.)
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
                const ticketStatusOption = eventBookingTicketStatuses.find(
                  (opt) => opt.value === ticket.status
                );

                return (
                  <TableRow key={ticket.id}>
                    <TableCell className="font-medium">{ticket.id}</TableCell>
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
                          <DropdownMenuLabel>Change Status</DropdownMenuLabel>
                          <DropdownMenuGroup>
                            {eventBookingTicketStatuses.map((option) => {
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
                                  disabled={
                                    !eventBookingTicketStatusTransitions[
                                      ticket.status
                                    ].includes(option.value)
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
  );
}

function CustomerInfoCard({
  eventBookingInfo,
}: {
  eventBookingInfo: EventBooking;
}) {
  return (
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
  );
}

function PaymentInfoCard({
  eventBookingInfo,
}: {
  eventBookingInfo: EventBooking;
}) {
  const paymentStatusOption = eventBookingPaymentStatuses.find(
    (opt) => opt.value === eventBookingInfo.payment.status
  );

  return (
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
            Stripe Processing Fee (3%)
          </p>
          <p className="text-sm font-semibold">
            {eventBookingInfo.currency
              ? `${getCurrencySymbol(eventBookingInfo.currency)} ${eventBookingInfo.stripeProcessingFee ?? 0}`
              : "-"}
          </p>
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            GST (10% after Stripe)
          </p>
          <p className="text-sm font-semibold">
            {eventBookingInfo.currency
              ? `${getCurrencySymbol(eventBookingInfo.currency)} ${eventBookingInfo.gstAmount ?? 0}`
              : "-"}
          </p>
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Platform Fee ({eventBookingInfo.platformFeePercent ?? 5}%)
          </p>
          <p className="text-sm font-semibold">
            {eventBookingInfo.currency
              ? `${getCurrencySymbol(eventBookingInfo.currency)} ${eventBookingInfo.platformFeeAmount ?? 0}`
              : "-"}
          </p>
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Net Amount After Charges
          </p>
          <p className="text-sm font-semibold text-primary">
            {eventBookingInfo.currency
              ? `${getCurrencySymbol(eventBookingInfo.currency)} ${eventBookingInfo.netAmount || eventBookingInfo.totalAmount}`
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
          <Badge variant="default" className={paymentStatusOption?.className}>
            {paymentStatusOption?.label}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}
