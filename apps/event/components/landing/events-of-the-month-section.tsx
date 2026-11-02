"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { formatInTimeZone } from "date-fns-tz";

import type { EventInfo } from "@workspace/types/event";

import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";
import { Skeleton } from "@workspace/ui/components/skeleton";

import { useGetPublicEventsQuery } from "@/store/api/eventApi";

function HighlightCard({ event }: { event: EventInfo }) {
  const tz = event.schedule.timezone ?? "UTC";
  const start = event.schedule.occurrences[0]?.start
    ? new Date(event.schedule.occurrences[0].start)
    : null;
  const minPrice =
    event.tickets.length > 0 ? Math.min(...event.tickets.map((t) => t.price)) : 0;
  const price = event.isFree ? "Free" : `From ${event.currency ?? ""} ${minPrice}`.trim();

  return (
    <Link
      prefetch={false}
      href={`/events/${event.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-white shadow-[0_2px_12px_rgba(20,22,43,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(20,22,43,0.10)]"
    >
      <div className="relative h-40 w-full overflow-hidden bg-muted">
        {event.cover && (
          <Image
            unoptimized
            src={event.cover}
            alt={event.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        {start && (
          <div className="absolute left-3 top-3 flex w-11 flex-col items-center rounded-lg bg-white py-1 shadow-md">
            <span className="text-[10px] font-semibold uppercase leading-none text-primary">
              {formatInTimeZone(start, tz, "MMM")}
            </span>
            <span className="text-lg font-bold leading-tight text-foreground">
              {formatInTimeZone(start, tz, "dd")}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
          {event.categories[0] ?? "Event"}
        </span>
        <h3 className="line-clamp-2 text-base font-semibold leading-snug text-foreground">
          {event.title}
        </h3>
        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <MapPin className="size-3.5 shrink-0" />
          <span className="truncate">
            {event.venue.name}, {event.venue.city}
          </span>
        </p>
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="text-sm font-semibold text-primary">{price}</span>
          <span className="flex size-8 items-center justify-center rounded-full border border-border text-foreground transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-white">
            <ArrowRight className="size-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export function EventsOfTheMonthSection() {
  const { data, isLoading } = useGetPublicEventsQuery("month=");
  const events = (data?.results ?? []).slice(0, 4);

  return (
    <section
      id="events-of-the-month"
      className="mx-auto w-full max-w-[80rem] px-6 py-14"
    >
      <div className="grid gap-8 lg:grid-cols-[220px_1fr] lg:gap-10">
        <RevealWrapper className="flex flex-col gap-4">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-primary">
            Featured Events
          </p>
          <h2 className="font-serif text-4xl font-medium leading-tight text-foreground">
            This Month&apos;s Highlights
          </h2>
          <ArrowRight className="size-5 text-primary" />
          <p className="text-sm leading-relaxed text-muted-foreground">
            Handpicked events you won&apos;t want to miss.
          </p>
          <Link
            prefetch={false}
            href="/events"
            className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            View all events
            <ArrowRight className="size-4" />
          </Link>
        </RevealWrapper>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {isLoading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-[320px] w-full rounded-2xl" />
            ))
          ) : events.length === 0 ? (
            <p className="col-span-full py-10 text-sm text-muted-foreground">
              No events this month. Check back soon.
            </p>
          ) : (
            events.map((event) => (
              <RevealWrapper key={event.slug} className="h-full">
                <HighlightCard event={event} />
              </RevealWrapper>
            ))
          )}
        </div>
      </div>
    </section>
  );
}