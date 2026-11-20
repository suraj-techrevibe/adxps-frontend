"use client";

import React from "react";
import Link from "next/link";
import { formatInTimeZone } from "date-fns-tz";
import { differenceInCalendarDays } from "date-fns";
import { CalendarIcon, Clock, ArrowRight, StarIcon, TicketIcon } from "lucide-react";

import {
  Card,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";

import { EventInfo } from "@workspace/types/event";
import { getInitials } from "@workspace/utils/get-initials";
import { getCurrencySymbol } from "@workspace/utils/get-currency-symbol";
import { CoverImage } from "@/components/shared/cover-image";

// ── Status type ────────────────────────────────────────────────────────────
export type EventStatus = "upcoming" | "ongoing" | "ended";

export function deriveEventStatus(eventInfo: EventInfo): EventStatus {
  const now = new Date();

  const start = eventInfo.schedule.occurrences[0]?.start
    ? new Date(eventInfo.schedule.occurrences[0].start)
    : null;

  const lastOccurrence =
    eventInfo.schedule.occurrences[eventInfo.schedule.occurrences.length - 1];
  const end = lastOccurrence?.end ? new Date(lastOccurrence.end) : null;

  if (!start) return "ended";
  if (now < start) return "upcoming";
  if (end && now > end) return "ended";
  return "ongoing";
}

// ── Shared prop type ───────────────────────────────────────────────────────
type CardProps = { eventInfo: EventInfo; textColor?: string };

// ── Sub-components ─────────────────────────────────────────────────────────

function DaysNotifier({ start }: { start: Date }) {
  const days = differenceInCalendarDays(start, new Date());
  const label =
    days === 0 ? "Today!" : days === 1 ? "Tomorrow!" : `In ${days} days`;
  const color = days < 7 ? "bg-red-500" : "bg-[#1e2a6e]";

  return (
    <span
      className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white shadow ${color}`}
    >
      <Clock className="size-2.5 shrink-0" />
      {label}
    </span>
  );
}

function TodayBadge() {
  return (
    <span className="flex items-center gap-1.5 rounded-full bg-emerald-500 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white shadow">
      <span className="relative flex size-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
        <span className="relative inline-flex size-1.5 rounded-full bg-white" />
      </span>
      Today
    </span>
  );
}

// ── UpcomingEventCard ──────────────────────────────────────────────────────
export function UpcomingEventCard({ eventInfo, textColor }: CardProps) {
  const tz = eventInfo.schedule.timezone;
  const firstOccurrence = eventInfo.schedule.occurrences[0];
  const firstStart = firstOccurrence?.start ? new Date(firstOccurrence.start) : null;
  const firstEnd = firstOccurrence?.end ? new Date(firstOccurrence.end) : null;
  const firstEntry = firstOccurrence?.entry ? new Date(firstOccurrence.entry) : null;
  const minPrice =
    eventInfo.tickets.length > 0
      ? Math.min(...eventInfo.tickets.map((t) => t.price))
      : 0;

  return (
    <Link href={`/events/${eventInfo.slug}`}>
      <Card className={`pt-0 pb-2 gap-0 w-full h-full flex flex-col transition-all duration-300 hover:shadow-md overflow-hidden bg-transparent border-[#f5a623]/40 hover:border-[#f5a623] ${textColor ?? "text-white"}`}>
        {/* Cover image */}
        <div className="relative w-full aspect-video overflow-hidden">
          <CoverImage
            src={eventInfo.cover}
            alt={eventInfo.title}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="absolute inset-0"
            fallback={
              <div className="absolute inset-0 flex items-center justify-center bg-accent text-3xl font-bold">
                {getInitials(eventInfo.title)}
              </div>
            }
          />
          {firstStart && (
            <div className="absolute top-2 right-2 z-20">
              <DaysNotifier start={firstStart} />
            </div>
          )}
        </div>

        {/* Body */}
        <CardHeader className="px-3 pt-3 pb-1 gap-2">
          <CardTitle className={`text-sm font-semibold line-clamp-2 leading-snug ${textColor ?? " text-white"}`}>
            {eventInfo.title}
          </CardTitle>

          {firstStart && (
            <>
              <div className={`flex items-center justify-between text-xs ${textColor ?? " text-white"}/80`}>
                <span className="font-semibold">
                  {eventInfo.isFree ? "Free" : `${eventInfo.currency ?? ""}-${minPrice}$`}
                </span>
                <div className="flex items-center gap-1">
                  <CalendarIcon className="size-3 shrink-0" />
                  <span>{formatInTimeZone(firstStart, tz, "dd MMM yyyy")}</span>
                </div>
              </div>

              {firstEnd && (
                <div className={`flex items-center justify-between text-xs ${textColor ?? " text-white"}/60`}>
                  <span>Day-{formatInTimeZone(firstStart, tz, "EEEE")}</span>
                  <div className="flex items-center gap-1">
                    <Clock className="size-3 shrink-0" />
                    <span>
                      {formatInTimeZone(firstStart, tz, "hh:mm aa")}
                      {"-"}
                      {formatInTimeZone(firstEnd, tz, "hh:mm aa")}
                    </span>
                  </div>
                </div>
              )}

              {firstEntry && (
                <div className={`flex items-center text-xs ${textColor ?? " text-white"}/50`}>
                  <Clock className="size-3 shrink-0 mr-1" />
                  <span>Doors Open: {formatInTimeZone(firstEntry, tz, "hh:mm aa")}</span>
                </div>
              )}
            </>
          )}
        </CardHeader>

        {/* Footer */}
        <CardFooter className="px-3 pb-1 pt-1 mt-auto flex justify-center">
          <span className="flex items-center gap-1 text-xs font-medium text-[#f5a623]">
            Explore More <ArrowRight className="size-3" />
          </span>
        </CardFooter>
      </Card>
    </Link>
  );
}

// ── OngoingEventCard ───────────────────────────────────────────────────────
export function OngoingEventCard({ eventInfo, textColor }: CardProps) {
  return (
    <Link href={`/events/${eventInfo.slug}`}>
      <Card className={`pt-0 gap-0 w-full h-full flex flex-col transition-all duration-300 hover:shadow-md overflow-hidden bg-transparent border-[#f5a623]/40 hover:border-[#f5a623] ${textColor ?? "text-white"}`}>
        {/* Cover image */}
        <div className="relative w-full aspect-video overflow-hidden">
          <CoverImage
            src={eventInfo.cover}
            alt={eventInfo.title}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="absolute inset-0"
            fallback={
              <div className="absolute inset-0 flex items-center justify-center bg-accent text-3xl font-bold">
                {getInitials(eventInfo.title)}
              </div>
            }
          />
          <div className="absolute top-2 right-2 z-20">
            <TodayBadge />
          </div>
        </div>

        {/* Body */}
        <CardHeader className="px-3 pt-3 pb-1 gap-2">
          <CardTitle className={`text-sm font-semibold line-clamp-2 leading-snug ${textColor ?? " text-white"}`}>
            {eventInfo.title}
          </CardTitle>
        </CardHeader>

        {/* Footer */}
        <CardFooter className="px-3 pb-3 pt-2 mt-auto flex justify-center">
          <span className="flex items-center gap-1 text-xs font-medium text-[#f5a623]">
            Explore More <ArrowRight className="size-3" />
          </span>
        </CardFooter>
      </Card>
    </Link>
  );
}

// ── EndedEventCard ─────────────────────────────────────────────────────────
export function EndedEventCard({ eventInfo, textColor }: CardProps) {
  const tz = eventInfo.schedule.timezone;
  const firstStart = eventInfo.schedule.occurrences[0]?.start
    ? new Date(eventInfo.schedule.occurrences[0].start)
    : null;

  return (
    <Link href={`/events/${eventInfo.slug}`}>
      <Card className="pt-0 gap-0 w-full h-full flex flex-col transition-all duration-300 hover:shadow-lg overflow-hidden bg-[#fdf8f0] border border-[#f5a623]/30 hover:border-[#f5a623] rounded-2xl group">

        {/* Cover image — rounded top corners only via overflow-hidden on Card */}
        <div className="relative w-full aspect-video overflow-hidden">
          <CoverImage
            src={eventInfo.cover}
            alt={eventInfo.title}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="absolute inset-0"
            imgClassName="grayscale brightness-75 transition-all duration-300 group-hover:brightness-90"
            fallback={
              <div className="absolute inset-0 flex items-center justify-center bg-accent text-3xl font-bold text-black">
                {getInitials(eventInfo.title)}
              </div>
            }
          />
        </div>

        {/* Title */}
        <CardHeader className="px-3 pt-3 pb-0 gap-0">
          <CardTitle className={`text-sm font-semibold line-clamp-2 leading-snug ${textColor ?? "text-foreground"}`}>
            {eventInfo.title}
          </CardTitle>
        </CardHeader>

        {/* Footer: date left, Watch Recap right */}
        <CardFooter className="px-3 pb-3 pt-2 mt-auto flex items-center justify-between gap-2">
          {firstStart && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <CalendarIcon className="size-3 shrink-0" />
              <span>{formatInTimeZone(firstStart, tz, "dd/MM/yyyy")}</span>
            </div>
          )}
          <span className="flex items-center gap-1 text-xs font-medium text-[#f5a623] ml-auto whitespace-nowrap">
            Watch Recap <ArrowRight className="size-3" />
          </span>
        </CardFooter>

      </Card>
    </Link>
  );
}

// ── RelatedEventCard ───────────────────────────────────────────────────────
export function RelatedEventCard({ eventInfo, textColor }: CardProps) {
  const tz = eventInfo.schedule.timezone;
  const first = eventInfo.schedule.occurrences[0];
  const last = eventInfo.schedule.occurrences[eventInfo.schedule.occurrences.length - 1];
  const startDate = first?.start ? new Date(first.start) : null;
  const endDate = last?.end ? new Date(last.end) : null;
  const minPrice =
    eventInfo.tickets.length > 0
      ? Math.min(...eventInfo.tickets.map((t) => t.price))
      : 0;
  const isSameDay =
    startDate && endDate
      ? formatInTimeZone(startDate, tz, "dd") === formatInTimeZone(endDate, tz, "dd")
      : true;

  return (
    <Link href={`/events/${eventInfo.slug}`}>
      <div className="rounded-xl overflow-hidden border border-border bg-card hover:shadow-md transition-shadow duration-200 h-full flex flex-col">
        {/* Image */}
        <div className="relative w-full aspect-video bg-zinc-200 dark:bg-zinc-800 shrink-0 overflow-hidden">
          <CoverImage
            src={eventInfo.cover}
            alt={eventInfo.title}
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="absolute inset-0"
            fallback={
              <div className="absolute inset-0 flex items-center justify-center bg-accent text-3xl font-bold">
                {getInitials(eventInfo.title)}
              </div>
            }
          />
          <button
            onClick={(e) => e.preventDefault()}
            className="absolute top-2 right-2 z-20 size-7 rounded-full bg-white/80 dark:bg-black/50 flex items-center justify-center hover:bg-white transition-colors"
          >
            <StarIcon className="size-3.5 text-zinc-600 dark:text-zinc-300" />
          </button>
          {eventInfo.categories.length > 0 && (
            <span className="absolute bottom-0 left-0 z-20 bg-yellow-400 text-yellow-900 text-[11px] font-bold px-3 py-1">
              {eventInfo.categories[0]}
            </span>
          )}
        </div>

        {/* Body */}
        <div className="flex gap-3 p-3 flex-1">
          {/* Date column */}
          {startDate ? (
            <div className="flex flex-col items-center justify-start min-w-[44px] pt-0.5">
              <span className="text-[11px] font-bold uppercase text-primary leading-none">
                {formatInTimeZone(startDate, tz, "MMM")}
              </span>
              <span className="text-xl font-extrabold leading-tight text-foreground">
                {formatInTimeZone(startDate, tz, "d")}
                {!isSameDay && endDate && (
                  <>
                    <span className="text-sm font-bold">-</span>
                    {formatInTimeZone(endDate, tz, "d")}
                  </>
                )}
              </span>
            </div>
          ) : (
            <div className="min-w-[44px]" />
          )}

          {/* Info column */}
          <div className="flex flex-col gap-1 min-w-0 flex-1">
            <p className={`font-bold text-sm leading-snug line-clamp-2 ${textColor ?? "text-foreground"}`}>
              {eventInfo.title}
            </p>
            <p className="text-xs text-muted-foreground truncate">
              {eventInfo.organizer.name}
            </p>
            {startDate && endDate && (
              <p className="text-xs text-muted-foreground">
                {formatInTimeZone(startDate, tz, "h:mm a")}
                {" – "}
                {formatInTimeZone(endDate, tz, "h:mm a")}
              </p>
            )}
            <div className="flex items-center gap-1 mt-auto pt-1">
              <TicketIcon className="size-3 text-primary shrink-0" />
              {eventInfo.isFree ? (
                <span className="text-xs font-semibold text-primary">FREE</span>
              ) : (
                <span className="text-xs font-semibold text-foreground">
                  {eventInfo.currency ? getCurrencySymbol(eventInfo.currency) : ""}
                  {minPrice.toLocaleString()}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

// ── EventCard — smart dispatcher ───────────────────────────────────────────
type EventCardProps = { eventInfo: EventInfo; status?: EventStatus; variant?: "related"; textColor?: string };

export function EventCard({ eventInfo, status: statusProp, variant, textColor }: EventCardProps) {
  if (variant === "related") return <RelatedEventCard eventInfo={eventInfo} textColor={textColor} />;

  if (!statusProp) return <RelatedEventCard eventInfo={eventInfo} textColor={textColor} />;

  if (statusProp === "upcoming") return <UpcomingEventCard eventInfo={eventInfo} textColor={textColor} />;
  if (statusProp === "ongoing") return <OngoingEventCard eventInfo={eventInfo} textColor={textColor} />;
  return <EndedEventCard eventInfo={eventInfo} textColor={textColor} />;
}