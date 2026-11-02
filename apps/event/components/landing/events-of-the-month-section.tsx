"use client";

import React, { useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";

import { formatInTimeZone } from "date-fns-tz";

import { Button } from "@workspace/ui/components/button";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

import { useGetPublicEventsQuery } from "@/store/api/eventApi";
import { useRouter } from "next/navigation";

import { Skeleton } from "@workspace/ui/components/skeleton";

export function EventsOfTheMonthSection() {
  const [current, setCurrent] = useState(0);
  const [activeThumb, setActiveThumb] = useState(0);
  const router = useRouter();

  const { data, isLoading } = useGetPublicEventsQuery("month=");
  const events = data?.results ?? [];

  const event = events[current] ?? null;
  const total = events.length;

  // Derived display fields
  const tz = event?.schedule.timezone ?? "UTC";
  const firstOccurrence = event?.schedule.occurrences[0];
  const firstStart = firstOccurrence?.start ? new Date(firstOccurrence.start) : null;
  const firstEnd = firstOccurrence?.end ? new Date(firstOccurrence.end) : null;
  const minPrice = event && event.tickets.length > 0
    ? Math.min(...event.tickets.map((t) => t.price))
    : 0;
  const displayPrice = event?.isFree ? "Free" : `${event?.currency ?? ""} ${minPrice}`;
  const displayDate = firstStart ? formatInTimeZone(firstStart, tz, "dd MMM yyyy") : "";
  const displayTime = firstStart && firstEnd
    ? `${formatInTimeZone(firstStart, tz, "hh:mm aa")} – ${formatInTimeZone(firstEnd, tz, "hh:mm aa")}`
    : firstStart ? formatInTimeZone(firstStart, tz, "hh:mm aa") : "";
  const displayLocation = event
    ? `${event.venue.name}, ${event.venue.city}`
    : "";
  // Strip HTML tags for plain-text description preview
  const plainDescription = event?.description
    ? event.description.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()
    : "";

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + total) % total);
    setActiveThumb(0);
  }, [total]);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % total);
    setActiveThumb(0);
  }, [total]);

  return (
    <section
      id="events-of-the-month"
      className="relative w-full max-w-[80rem] mx-auto sm:px-6"
    >
      <div className="w-full py-3 sm:py-12 lg:py-16">
        {/* Section title */}
        <RevealWrapper>
          <h2 className="text-center text-2xl md:text-3xl font-semibold text-white mb-8 tracking-wide">
            Events&nbsp;Of The Month
          </h2>
        </RevealWrapper>

        {/* Card */}
        {isLoading ? (
          <div className="rounded-sm p-6 md:p-0 grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left skeleton */}
            <div className="flex flex-col gap-4">
              <Skeleton className="h-6 w-3/4 rounded-sm" />
              <Skeleton className="h-4 w-1/3 rounded-sm" />
              <div className="flex flex-col gap-2">
                <Skeleton className="h-3 w-full rounded-sm" />
                <Skeleton className="h-3 w-full rounded-sm" />
                <Skeleton className="h-3 w-2/3 rounded-sm" />
              </div>
              <Skeleton className="h-7 w-24 rounded-sm" />
              <div className="grid grid-cols-2 gap-3">
                <Skeleton className="h-4 w-full rounded-sm" />
                <Skeleton className="h-4 w-full rounded-sm" />
                <Skeleton className="h-4 w-full rounded-sm" />
                <Skeleton className="h-4 w-full rounded-sm" />
              </div>
              <div className="flex gap-3 mt-2">
                <Skeleton className="h-9 w-32 rounded-sm" />
                <Skeleton className="h-9 w-32 rounded-sm" />
              </div>
            </div>
            {/* Right skeleton */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <Skeleton className="h-4 w-12 rounded-sm" />
                <div className="flex gap-2">
                  <Skeleton className="h-7 w-7 rounded-sm" />
                  <Skeleton className="h-7 w-7 rounded-sm" />
                </div>
              </div>
              <Skeleton className="w-full aspect-video rounded-sm" />
              <div className="grid grid-cols-4 gap-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} className="h-16 w-full rounded-sm" />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-sm p-6 md:p-0 grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* ── Left: event info ── */}
            <div className="flex flex-col gap-4">
              <h3 className="text-white font-semibold text-lg leading-snug cursor-pointer ">

                <a href={`/events/${event?.slug}`} className="hover:underline">

                  {event?.title}
                </a>
              </h3>

              {/* Mobile gallery — below title, no label */}
              <div className="flex flex-col gap-3 md:hidden">
                <div className="w-full aspect-video rounded-sm overflow-hidden">
                  {event?.images?.[activeThumb] ?? event?.cover ? (
                    <Image
                      src={event.images?.[activeThumb] ?? event.cover}
                      alt={event?.title ?? ""}
                      width={600}
                      height={340}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-white/10" />
                  )}
                </div>

                {event?.images && event.images.length > 1 && (
                  <div className="grid grid-cols-4 gap-2">
                    {event.images.slice(0, 4).map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveThumb(i)}
                        className={`overflow-hidden rounded-sm border-2 transition-all ${i === activeThumb ? "border-[#f5a623]" : "border-transparent"
                          }`}
                      >
                        <Image
                          src={img}
                          alt={`${event?.title ?? ""} image ${i + 1}`}
                          width={120}
                          height={80}
                          className="w-full h-16 object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <p className="text-white/60 text-sm">{event?.organizer.name}</p>
              <p className="text-white/80 text-sm leading-relaxed line-clamp-4">
                {plainDescription}
              </p>

              <p className="text-[#f5a623] font-bold text-xl">{displayPrice}</p>

              {/* Date + Time/Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-white/80">
                <div className="flex items-center gap-2">
                  <CalendarDays className="size-4 text-white/50 shrink-0" />
                  <span>{displayDate}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <p>
                    <span className="font-semibold text-white">Time: </span>
                    {displayTime}
                  </p>
                  <p>
                    <span className="font-semibold text-white">Location: </span>
                    {displayLocation}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 mt-2 flex-wrap">
                <Link
                  prefetch={false}
                  href={`/events/${event?.slug}`}
                >
                  <Button
                    className="bg-[#f5a623] hover:bg-[#e09610] text-white rounded-none text-xs uppercase tracking-widest px-6">
                    Explore More
                  </Button>
                </Link>

                <Button
                  variant="outline"
                  onClick={() => router.push(`/events/${event?.slug}`)}
                  className="border-[#f5a623] text-[#f5a623] hover:bg-[#f5a623]/10 rounded-none text-xs uppercase tracking-widest px-6 bg-transparent"
                >
                  Buy Tickets
                </Button>
              </div>
            </div>

            {/* ── Right: gallery ── */}
            <div className="hidden md:flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-white font-semibold text-sm">Gallery</span>
                <div className="flex gap-2">
                  <button
                    onClick={prev}
                    disabled={total <= 1}
                    className="border border-white/30 text-white rounded-sm p-1.5 hover:bg-white/10 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                    aria-label="Previous event"
                  >
                    <ChevronLeft className="size-4" />
                  </button>
                  <button
                    onClick={next}
                    disabled={total <= 1}
                    className="border border-white/30 text-white rounded-sm p-1.5 hover:bg-white/10 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                    aria-label="Next event"
                  >
                    <ChevronRight className="size-4" />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-white/80">
                    {current + 1} of {total}
                  </p>
                </div>
                {/* Dot indicators */}
                <div className="flex gap-1.5">
                  {events.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => { setCurrent(i); setActiveThumb(0); }}
                      className={`h-1.5 rounded-full transition-all duration-300 ${i === current
                        ? "w-6 bg-[#f5a623]"
                        : "w-1.5 bg-white/30"
                        }`}
                      aria-label={`Go to event ${i + 1}`}
                    />
                  ))}
                </div>
              </div>

              {/* Main gallery image */}
              <div className="w-full aspect-video rounded-sm overflow-hidden">
                {event?.images?.[activeThumb] ?? event?.cover ? (
                  <Image
                    src={event.images?.[activeThumb] ?? event.cover}
                    alt={event.title}
                    width={600}
                    height={340}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-white/10" />
                )}
              </div>

              {/* Thumbnails — images of the current event */}
              {event?.images && event.images.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {event.images.slice(0, 4).map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveThumb(i)}
                      className={`overflow-hidden rounded-sm border-2 transition-all ${i === activeThumb ? "border-[#f5a623]" : "border-transparent"
                        }`}
                    >
                      <Image
                        src={img}
                        alt={`${event.title} image ${i + 1}`}
                        width={120}
                        height={80}
                        className="w-full h-16 object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
