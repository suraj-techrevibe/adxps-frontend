"use client";

import Link from "next/link";
import Image from "next/image";
import {
    MapPin,
    Clock,
    CalendarDays,
    Calendar as CalendarIcon,
    ArrowRight,
} from "lucide-react";
import { formatInTimeZone } from "date-fns-tz";

import { cn } from "@workspace/ui/lib/utils";

type EventInfo = import("@workspace/types/event").EventInfo;

// ─── Category badge colors (real EventCategoryEnum values)
const CATEGORY_COLORS: Record<string, string> = {
    Music: "bg-purple-500",
    Sports: "bg-blue-500",
    Food: "bg-pink-500",
    Art: "bg-amber-600",
    Business: "bg-indigo-500",
    Community: "bg-green-500",
    Health: "bg-rose-500",
    Tech: "bg-cyan-600",
    Other: "bg-orange-500",
};

export function EventGridCard({
    eventInfo,
    className,
    variant = "vertical",
}: {
    eventInfo: EventInfo;
    className?: string;
    variant?: "vertical" | "horizontal";
}) {
    const isHorizontal = variant === "horizontal";
    const tz = eventInfo.schedule.timezone;
    const occurrence = eventInfo.schedule.occurrences[0];
    const startDate = occurrence?.start ? new Date(occurrence.start) : null;
    const endDate = occurrence?.end ? new Date(occurrence.end) : null;
    const entryDate = occurrence?.entry ? new Date(occurrence.entry) : null;

    const day = startDate ? formatInTimeZone(startDate, tz, "dd") : "--";
    const monthYear = startDate ? formatInTimeZone(startDate, tz, "MMM yyyy") : "";

    const category = eventInfo.categories[0] ?? "Other";
    const badgeColor = CATEGORY_COLORS[category] ?? "bg-orange-500";
    const imageUrl = eventInfo.cover;
    const venue = eventInfo.venue;

    const statusText = entryDate
        ? `Doors Open: ${formatInTimeZone(entryDate, tz, "hh:mm aa")}`
        : startDate
            ? formatInTimeZone(startDate, tz, "hh:mm aa")
            : "Details TBA";

    return (
        <Link href={`/events/${eventInfo.slug}`} className={cn("group block w-full h-full", className)}>
            <div
                className={cn(
                    "bg-white rounded-xl overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.04)] border border-gray-100 flex h-full transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]",
                    isHorizontal ? "flex-col sm:flex-row" : "flex-col"
                )}
            >
                {/* Image Header */}
                <div
                    className={cn(
                        "relative overflow-hidden bg-gray-100",
                        isHorizontal
                            ? "h-[180px] w-full sm:h-auto sm:w-[260px] sm:shrink-0"
                            : "h-[180px] w-full"
                    )}
                >
                    {imageUrl ? (
                        <Image
                            unoptimized
                            src={imageUrl}
                            alt={eventInfo.title}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                    ) : (
                        <div className="absolute inset-0 bg-gradient-to-br from-orange-100 to-amber-50 flex items-center justify-center">
                            <CalendarIcon className="size-8 text-orange-300" />
                        </div>
                    )}

                    {/* Category Badge */}
                    <span
                        className={cn(
                            "absolute top-3 left-3 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider",
                            badgeColor
                        )}
                    >
                        {category}
                    </span>

                    {/* Date Badge */}
                    <div className="absolute top-3 right-3 bg-white text-gray-800 text-[10px] font-bold px-2 py-1 rounded-md flex flex-col items-center justify-center min-w-[45px] shadow-sm">
                        <span className="text-sm leading-none">{day}</span>
                        <span className="text-[9px] uppercase tracking-wider text-gray-500">{monthYear}</span>
                    </div>
                </div>

                {/* Content Body */}
                <div className="p-4 flex flex-col flex-1">
                    <h3 className="font-semibold text-[#1A1B3A] text-[15px] leading-snug line-clamp-1 mb-3">
                        {eventInfo.title}
                    </h3>

                    {/* Event Details */}
                    <div className="flex flex-col gap-2 text-[11px] text-gray-500 mb-4">
                        <div className="flex items-start gap-1.5">
                            <MapPin className="size-3.5 shrink-0 mt-0.5 text-gray-400" />
                            <span className="line-clamp-1">
                                {venue?.name}
                                {venue?.name && venue?.state ? ", " : ""}
                                {venue?.state}
                            </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <Clock className="size-3.5 shrink-0 text-gray-400" />
                            <span>
                                {startDate && endDate
                                    ? `${formatInTimeZone(startDate, tz, "hh:mm aa")} - ${formatInTimeZone(endDate, tz, "hh:mm aa")}`
                                    : "Time TBA"}
                            </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <CalendarDays className="size-3.5 shrink-0 text-gray-400" />
                            <span>
                                {startDate ? formatInTimeZone(startDate, tz, "dd MMM yyyy") : "Date TBA"}
                            </span>
                        </div>
                    </div>

                    {/* Card Footer */}
                    <div className="mt-auto flex items-center justify-between pt-3 border-t border-gray-100">
                        <span className="text-[10px] font-medium text-gray-600 bg-gray-50 px-2.5 py-1.5 rounded-md border border-gray-200 inline-flex items-center">
                            {statusText}
                        </span>
                        <span className="text-[11px] font-bold text-[#f5a623] inline-flex items-center gap-1">
                            Explore More <ArrowRight className="size-3" />
                        </span>
                    </div>
                </div>
            </div>
        </Link>
    );
}
