"use client";

import React from "react";
import { format } from "date-fns";
import {
  CalendarCogIcon,
  TicketsIcon,
  BanknoteIcon,
  TrendingUpIcon,
  CheckCircle2Icon,
  ClockIcon,
  XCircleIcon,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
import { Badge } from "@workspace/ui/components/badge";
import { Skeleton } from "@workspace/ui/components/skeleton";
import {
  EventBookingPaymentStatusEnum,
  EventStatusEnum,
} from "@workspace/types/event";

import {
  useGetMyEventsQuery,
  useGetMyBookingsQuery,
} from "@/store/api/eventApi";

const paymentBadge: Record<
  string,
  { label: string; icon: React.ReactNode; className: string }
> = {
  [EventBookingPaymentStatusEnum.PAID]: {
    label: "Paid",
    icon: <CheckCircle2Icon className="size-3" />,
    className: "bg-green-100 text-green-800 border-green-200",
  },
  [EventBookingPaymentStatusEnum.PENDING]: {
    label: "Pending",
    icon: <ClockIcon className="size-3" />,
    className: "bg-yellow-100 text-yellow-800 border-yellow-200",
  },
  [EventBookingPaymentStatusEnum.FAILED]: {
    label: "Failed",
    icon: <XCircleIcon className="size-3" />,
    className: "bg-red-100 text-red-800 border-red-200",
  },
};

export function OverviewDashboard() {
  const { data: eventsData, isLoading: eventsLoading } =
    useGetMyEventsQuery("limit=100&page=1");
  const { data: bookingsData, isLoading: bookingsLoading } =
    useGetMyBookingsQuery("limit=5&page=1");

  const events = eventsData?.results ?? [];
  const bookings = bookingsData?.results ?? [];

  const publishedEvents = events.filter(
    (e) => e.status === EventStatusEnum.PUBLISHED,
  );
  const totalRevenue = bookingsData?.chargeStats?.grossAmount ?? 0;
  const currency = bookings[0]?.currency ?? "AUD";
  const upcomingEvents = events.filter((event) => {
    const start = event.schedule.occurrences[0]?.start;
    return (
      event.status === EventStatusEnum.PUBLISHED &&
      start &&
      new Date(start) > new Date()
    );
  });

  const statCards = [
    {
      title: "Total Events",
      value: eventsLoading ? "—" : (eventsData?.totalResults ?? 0),
      sub: `${publishedEvents.length} published`,
      icon: <CalendarCogIcon className="size-5 text-muted-foreground" />,
    },
    {
      title: "Total Bookings",
      value: bookingsLoading ? "—" : (bookingsData?.totalResults ?? 0),
      sub: "Across all events",
      icon: <TicketsIcon className="size-5 text-muted-foreground" />,
    },
    {
      title: "Total Revenue",
      value: `${currency} ${totalRevenue.toLocaleString()}`,
      sub: "Across paid bookings",
      icon: <BanknoteIcon className="size-5 text-muted-foreground" />,
    },
    {
      title: "Upcoming Events",
      value: eventsLoading ? "—" : upcomingEvents.length,
      sub: "Published events ahead",
      icon: <TrendingUpIcon className="size-5 text-muted-foreground" />,
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <Card key={card.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {card.title}
              </CardTitle>
              {card.icon}
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{card.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{card.sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent bookings */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recent Bookings</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {bookingsLoading ? (
              <div className="flex flex-col gap-2 px-6 py-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Skeleton key={i} className="h-10 w-full rounded-sm" />
                ))}
              </div>
            ) : bookings.length === 0 ? (
              <p className="px-6 py-8 text-sm text-muted-foreground text-center">
                No bookings yet.
              </p>
            ) : (
              <div className="divide-y">
                {bookings.map((booking) => {
                  const badge = paymentBadge[booking.payment.status];
                  return (
                    <div
                      key={booking.id}
                      className="flex items-center justify-between px-6 py-3"
                    >
                      <div className="flex flex-col gap-0.5">
                        <span className="text-sm font-medium">
                          {booking.customer.name}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          #{booking.referenceNumber}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        {badge && (
                          <Badge
                            variant="outline"
                            className={`flex items-center gap-1 ${badge.className}`}
                          >
                            {badge.icon}
                            {badge.label}
                          </Badge>
                        )}
                        <span className="text-sm font-semibold whitespace-nowrap">
                          {booking.currency} {booking.totalAmount}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Event performance */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">My Events</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {eventsLoading ? (
              Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-12 w-full rounded-sm" />
              ))
            ) : events.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">
                No events yet.
              </p>
            ) : (
              events.slice(0, 5).map((event) => {
                const totalCapacity = event.tickets.reduce(
                  (s, t) => s + (t.isLimited ? t.total : 0),
                  0,
                );
                const totalSold = event.tickets.reduce((s, t) => s + t.sold, 0);
                const pct =
                  totalCapacity > 0
                    ? Math.round((totalSold / totalCapacity) * 100)
                    : 0;
                const start = event.schedule.occurrences[0]?.start;
                return (
                  <div key={event.id} className="flex flex-col gap-1">
                    <div className="flex justify-between items-center text-sm">
                      <span className="font-medium truncate max-w-[60%]">
                        {event.title}
                      </span>
                      <span className="text-muted-foreground text-xs">
                        {totalSold} tickets sold
                      </span>
                    </div>
                    {totalCapacity > 0 && (
                      <div className="w-full bg-muted rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    )}
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>
                        {start ? format(new Date(start), "dd MMM yyyy") : "—"}
                      </span>
                      <Badge variant="outline" className="text-[10px] py-0">
                        {event.status}
                      </Badge>
                    </div>
                  </div>
                );
              })
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
