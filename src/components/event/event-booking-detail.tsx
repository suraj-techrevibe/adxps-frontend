"use client";

import React from "react";
import { useParams } from "next/navigation";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useGetEventBookingByIdQuery } from "@/store/api/eventApi";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { formatToTitleCase } from "@/lib/string-utils";
import { format } from "date-fns";
import { CheckCircleIcon, CheckIcon, CopyIcon } from "lucide-react";
import { getCurrencySymbol } from "@/lib/currency-utils";

export function EventBookingDetail() {
  const params = useParams<{ eventBookingId: string }>();
  const [copiedField, setCopiedField] = React.useState<string | null>(null);

  const {
    data: eventBookingInfo,
    isLoading,
    isSuccess,
  } = useGetEventBookingByIdQuery(params.eventBookingId);

  async function copyToClipboard(text: string, field: string) {
    await navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  }

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (!isSuccess) {
    return <p>Failed to show event booking info</p>;
  }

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
                <span className="text-xs font-mono text-gray-900 bg-gray-100 px-3 py-2 rounded-lg flex-1">
                  {eventBookingInfo.referenceNumber}
                </span>
                <button
                  onClick={() =>
                    copyToClipboard(
                      eventBookingInfo.referenceNumber,
                      "reference-number"
                    )
                  }
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  {copiedField === "reference-number" ? (
                    <CheckIcon className="size-4 text-muted-foreground" />
                  ) : (
                    <CopyIcon className="size-4 text-muted-foreground" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                Event ID
              </label>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-mono text-gray-900 bg-gray-100 px-3 py-2 rounded-lg flex-1">
                  {eventBookingInfo.eventId}
                </span>
                <button
                  onClick={() =>
                    copyToClipboard(eventBookingInfo.eventId, "event-id")
                  }
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  {copiedField === "event-id" ? (
                    <CheckIcon className="size-4 text-muted-foreground" />
                  ) : (
                    <CopyIcon className="size-4 text-muted-foreground" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                Session ID
              </label>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-mono text-gray-900 bg-gray-100 px-3 py-2 rounded-lg flex-1 truncate">
                  {eventBookingInfo.sessionId}
                </span>
                <button
                  onClick={() =>
                    copyToClipboard(
                      eventBookingInfo.sessionId,
                      "stripe-session"
                    )
                  }
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  {copiedField === "stripe-session" ? (
                    <CheckIcon className="size-4 text-muted-foreground" />
                  ) : (
                    <CopyIcon className="size-4 text-muted-foreground" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                Payment Intent ID
              </label>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-mono text-gray-900 bg-gray-100 px-3 py-2 rounded-lg flex-1 truncate">
                  {eventBookingInfo.paymentIntentId}
                </span>
                <button
                  onClick={() =>
                    copyToClipboard(
                      eventBookingInfo.paymentIntentId,
                      "payment-intent"
                    )
                  }
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  {copiedField === "payment-intent" ? (
                    <CheckIcon className="size-4 text-muted-foreground" />
                  ) : (
                    <CopyIcon className="size-4 text-muted-foreground" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                Created At
              </label>
              <p className="text-xs text-gray-900 bg-gray-100 px-3 py-2 rounded-lg">
                {format(eventBookingInfo.createdAt, "dd MMM yyyy, hh:mm aa")}
              </p>
            </div>

            <div>
              <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                Expires At
              </label>
              <p className="text-xs text-gray-900 bg-gray-100 px-3 py-2 rounded-lg">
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
                </TableRow>
              </TableHeader>
              <TableBody>
                {eventBookingInfo.tickets.map((ticket) => (
                  <TableRow key={ticket.id}>
                    <TableCell className="font-medium">{ticket.id}</TableCell>
                    <TableCell>{ticket.variant}</TableCell>
                    <TableCell>{ticket.price}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">
                        {formatToTitleCase(ticket.status)}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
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
              <Badge variant="secondary">
                {formatToTitleCase(eventBookingInfo.payment.status)}
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
