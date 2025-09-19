"use client";

import {
  CheckIcon,
  CloudAlertIcon,
  CopyIcon,
  EllipsisIcon,
  Loader2Icon,
} from "lucide-react";
import React from "react";
import { toast } from "sonner";
import { format } from "date-fns";
import { useParams } from "next/navigation";

import {
  useChangeEventTicketStatusByIdMutation,
  useGetEventBookingByIdQuery,
} from "@/store/api/eventApi";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatToTitleCase } from "@/lib/string-utils";
import { getCurrencySymbol } from "@/lib/currency-utils";
import { eventTicketStatuses } from "@/constants/event/event-ticket-statuses";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { eventBookingPaymentStatuses } from "@/constants/event/event-booking-payment-statuses";

export function EventBookingDetail() {
  const params = useParams<{ eventBookingId: string }>();
  const [copiedField, setCopiedField] = React.useState<string | null>(null);

  const {
    data: eventBookingInfo,
    isLoading,
    isSuccess,
  } = useGetEventBookingByIdQuery(params.eventBookingId);
  const [changeEventTicketStatus] = useChangeEventTicketStatusByIdMutation();

  async function copyToClipboard(text: string, field: string) {
    await navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  }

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
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
      <div className="flex flex-col gap-6 col-span-1 lg:col-span-2">
        <Card className="gap-4">
          <CardHeader>
            <CardTitle>Transaction Details</CardTitle>
          </CardHeader>

          <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                Reference Number
              </label>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-mono border px-3 py-2 rounded-lg flex-1">
                  {eventBookingInfo.referenceNumber}
                </span>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() =>
                    copyToClipboard(
                      eventBookingInfo.referenceNumber,
                      "reference-number"
                    )
                  }
                  className="rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-700"
                >
                  {copiedField === "reference-number" ? (
                    <CheckIcon className="size-4 text-muted-foreground" />
                  ) : (
                    <CopyIcon className="size-4 text-muted-foreground" />
                  )}
                </Button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                Event ID
              </label>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-mono border px-3 py-2 rounded-lg flex-1">
                  {eventBookingInfo.eventId}
                </span>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() =>
                    copyToClipboard(eventBookingInfo.eventId, "event-id")
                  }
                  className="rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-700"
                >
                  {copiedField === "event-id" ? (
                    <CheckIcon className="size-4 text-muted-foreground" />
                  ) : (
                    <CopyIcon className="size-4 text-muted-foreground" />
                  )}
                </Button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                Session ID
              </label>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-mono border px-3 py-2 rounded-lg flex-1 truncate">
                  {eventBookingInfo.sessionId}
                </span>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() =>
                    copyToClipboard(
                      eventBookingInfo.sessionId,
                      "stripe-session"
                    )
                  }
                  className="rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-700"
                >
                  {copiedField === "stripe-session" ? (
                    <CheckIcon className="size-4 text-muted-foreground" />
                  ) : (
                    <CopyIcon className="size-4 text-muted-foreground" />
                  )}
                </Button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                Payment Intent ID
              </label>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-mono border px-3 py-2 rounded-lg flex-1 truncate">
                  {eventBookingInfo.paymentIntentId}
                </span>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() =>
                    copyToClipboard(
                      eventBookingInfo.paymentIntentId,
                      "payment-intent"
                    )
                  }
                  className="rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-700"
                >
                  {copiedField === "payment-intent" ? (
                    <CheckIcon className="size-4 text-muted-foreground" />
                  ) : (
                    <CopyIcon className="size-4 text-muted-foreground" />
                  )}
                </Button>
              </div>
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

        <Card className="gap-2">
          <CardHeader>
            <CardTitle>Tickets ({eventBookingInfo.tickets.length})</CardTitle>
          </CardHeader>

          <CardContent className="flex flex-col gap-2">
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
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col gap-6">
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
                {getCurrencySymbol(eventBookingInfo.currency)}
                {eventBookingInfo.totalAmount}
              </p>
            </div>

            <div>
              <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                Total Booking Fee
              </p>
              <p className="text-sm font-semibold">
                {getCurrencySymbol(eventBookingInfo.currency)}
                {eventBookingInfo.totalBookingFee}
              </p>
            </div>

            <div>
              <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                Payment Method
              </p>
              <p className="text-sm font-semibold">
                {formatToTitleCase(eventBookingInfo.payment.method)}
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
