"use client";

import React from "react";
import Link from "next/link";
import { AlertCircleIcon, DownloadIcon, Loader2Icon } from "lucide-react";

import { useGetPublicTicketQuery } from "@/store/api/eventApi";
import { Button } from "@workspace/ui/components/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";

type TicketPageProps = {
  params: Promise<{ ticketToken: string }>;
};

function formatEventDate(value: string | undefined, timezone: string) {
  if (!value) return "Date to be announced";

  return new Intl.DateTimeFormat("en-AU", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: timezone,
  }).format(new Date(value));
}

export default function TicketPage({ params }: TicketPageProps) {
  const [ticketToken, setTicketToken] = React.useState<string>();

  React.useEffect(() => {
    params.then(({ ticketToken: token }) => setTicketToken(token));
  }, [params]);

  const { data, isLoading, isError } = useGetPublicTicketQuery(ticketToken!, {
    skip: !ticketToken,
  });

  if (isLoading || !ticketToken) {
    return (
      <main className="flex min-h-dvh items-center justify-center px-6">
        <Loader2Icon className="size-8 animate-spin text-[#f59e0b]" />
      </main>
    );
  }

  if (isError || !data) {
    return (
      <main className="flex min-h-dvh items-center justify-center px-6">
        <Card className="w-full max-w-md text-center">
          <CardContent className="flex flex-col items-center gap-4 pt-8">
            <AlertCircleIcon className="size-12 text-[#f59e0b]" />
            <div>
              <h1 className="text-xl font-bold">Ticket link unavailable</h1>
              <p className="mt-2 text-sm text-muted-foreground">
                This ticket link is invalid, expired, or no longer available.
              </p>
            </div>
            <Link href="/">
              <Button>Back to website</Button>
            </Link>
          </CardContent>
        </Card>
      </main>
    );
  }

  const { booking, event } = data;

  return (
    <main className="min-h-dvh bg-muted/30 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-2xl">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#f59e0b]">
              AD Events
            </p>
            <h1 className="mt-1 text-2xl font-bold">Your event ticket</h1>
          </div>
          <Button variant="outline" onClick={() => window.print()}>
            <DownloadIcon className="mr-2 size-4" />
            Download
          </Button>
        </div>

        <Card className="overflow-hidden">
          <div className="h-2 bg-[#f59e0b]" />
          <CardHeader>
            <CardTitle>{event.title}</CardTitle>
            <p className="text-sm text-muted-foreground">
              Booking reference: {booking.referenceNumber}
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-4 rounded-lg bg-muted/50 p-4 text-sm sm:grid-cols-2">
              <div>
                <p className="font-semibold">When</p>
                <p className="text-muted-foreground">
                  {formatEventDate(
                    event.schedule.occurrences[0]?.start,
                    event.schedule.timezone,
                  )}
                </p>
              </div>
              <div>
                <p className="font-semibold">Where</p>
                <p className="text-muted-foreground">{event.venue.name}</p>
              </div>
              <div>
                <p className="font-semibold">Attendee</p>
                <p className="text-muted-foreground">{booking.customerName}</p>
              </div>
              <div>
                <p className="font-semibold">Total</p>
                <p className="text-muted-foreground">
                  {booking.currency ?? ""}
                  {booking.totalAmount}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {booking.tickets.map((ticket) => (
                <div
                  key={ticket.id}
                  className="flex flex-col items-center gap-4 rounded-lg border p-4 sm:flex-row"
                >
                  <img
                    src={ticket.qrUrl}
                    alt={`QR code for ${ticket.variant} ticket`}
                    className="size-32"
                  />
                  <div className="text-center sm:text-left">
                    <p className="font-semibold">{ticket.variant}</p>
                    <p className="text-sm text-muted-foreground">
                      {ticket.status}
                    </p>
                    <p className="mt-1 text-sm">
                      {booking.currency ?? ""}
                      {ticket.price}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
