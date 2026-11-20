"use client";

import React, { useState, useRef, useMemo, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    Search,
    ChevronLeft,
    ChevronRight,
    ChevronDown,
    X,
    MapPin,
    Calendar as CalendarIcon,
    ArrowRight,
} from "lucide-react";
import {
    format,
    startOfMonth,
    endOfMonth,
    startOfYear,
    endOfYear,
} from "date-fns";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

import { AU_STATES, DATE_FILTER_OPTIONS } from "@/constants/events-section";
import { EventGridCard } from "@/components/shared/event-grid-card";
import { ComingSoonCard } from "@/components/shared/coming-soon-card";
import { useGetPublicEventsQuery } from "@/store/api/eventApi";
import { Skeleton } from "@workspace/ui/components/skeleton";
import { cn } from "@workspace/ui/lib/utils";

// ─── Types
type FilterState = {
    keywords: string;
    states: string[];
    date: string;
};

type EventInfo = import("@workspace/types/event").EventInfo;

const EMPTY_FILTERS: FilterState = {
    keywords: "",
    states: [],
    date: "",
};

// ─── Build query string from applied filters
function buildQueryString(f: FilterState): string {
    const parts: string[] = ["limit=10&page=1", "status=upcoming"];

    if (f.keywords.trim()) {
        parts.push(`keywords=${encodeURIComponent(f.keywords.trim())}`);
    }

    if (f.states.length > 0) {
        parts.push(`states=${f.states.join(",")}`);
    }

    if (f.date) {
        const today = new Date();
        let dateFrom = "";
        let dateTo = "";

        if (f.date === "Today") {
            dateFrom = dateTo = format(today, "yyyy-MM-dd");
        } else if (f.date === "This Month") {
            dateFrom = format(startOfMonth(today), "yyyy-MM-dd");
            dateTo = format(endOfMonth(today), "yyyy-MM-dd");
        } else if (f.date === "This Year") {
            dateFrom = format(startOfYear(today), "yyyy-MM-dd");
            dateTo = format(endOfYear(today), "yyyy-MM-dd");
        }

        if (dateFrom) parts.push(`dateFrom=${dateFrom}&dateTo=${dateTo}`);
    }

    return parts.join("&");
}

// When a category has only a few events, the fixed-width scroll row leaves
// large empty gaps on either side. Switch those rows to full-width,
// horizontal (image-left / description-right) cards instead.
const COMPACT_LAYOUT_MAX = 2;

/* ========================================================= */
/* STATE EVENTS ROW (NSW / VIC) — horizontal track */
/* ========================================================= */
function StateEventsColumn({
    title,
    events,
    isLoading,
}: {
    title: string;
    events: EventInfo[];
    isLoading: boolean;
}) {
    const trackRef = useRef<HTMLDivElement>(null);
    const [canPrev, setCanPrev] = useState(false);
    const [canNext, setCanNext] = useState(false);

    const singleEvent = events.length === 1 ? events[0] : null;
    const useWideLayout = events.length === COMPACT_LAYOUT_MAX;

    const SCROLL_AMOUNT = 592;

    const updateArrows = useCallback(() => {
        const track = trackRef.current;
        if (!track) return;
        setCanPrev(track.scrollLeft > 0);
        setCanNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 1);
    }, []);

    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;
        updateArrows();
        track.addEventListener("scroll", updateArrows, { passive: true });
        return () => track.removeEventListener("scroll", updateArrows);
    }, [events, updateArrows]);

    const scrollBy = useCallback((dir: "prev" | "next") => {
        const track = trackRef.current;
        if (!track) return;
        track.scrollBy({ left: dir === "next" ? SCROLL_AMOUNT : -SCROLL_AMOUNT, behavior: "smooth" });
    }, []);

    return (
        <div className="flex flex-col gap-3">
            {/* Column header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                    <div className="w-1 h-5 bg-[#f5a623] rounded-full" />
                    <h3 className="text-[#1A1B3A] font-bold text-lg">{title}</h3>
                </div>
                <div className="flex items-center gap-3">
                    <p className="text-xs text-gray-500">
                        {isLoading ? "" : `${events.length} event${events.length !== 1 ? "s" : ""}`}
                    </p>
                    {!isLoading && events.length > COMPACT_LAYOUT_MAX && (
                        <div className="flex items-center gap-1">
                            <button
                                onClick={() => scrollBy("prev")}
                                disabled={!canPrev}
                                aria-label="Previous"
                                className="flex items-center justify-center w-7 h-7 rounded-full border border-gray-200 bg-white hover:border-[#f5a623] hover:text-[#f5a623] text-gray-500 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                            >
                                <ChevronLeft className="size-4" />
                            </button>
                            <button
                                onClick={() => scrollBy("next")}
                                disabled={!canNext}
                                aria-label="Next"
                                className="flex items-center justify-center w-7 h-7 rounded-full border border-gray-200 bg-white hover:border-[#f5a623] hover:text-[#f5a623] text-gray-500 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                            >
                                <ChevronRight className="size-4" />
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Cards */}
            <div className={isLoading || (!singleEvent && !useWideLayout) ? "min-h-[380px]" : undefined}>
                {isLoading ? (
                    <div className="flex gap-4 overflow-hidden">
                        {Array.from({ length: 3 }).map((_, i) => (
                            <Skeleton key={i} className="shrink-0 w-[280px] h-[380px] rounded-xl" />
                        ))}
                    </div>
                ) : singleEvent ? (
                    <div className="grid grid-cols-2 gap-3 md:flex md:flex-row md:gap-4">
                        <EventGridCard
                            eventInfo={singleEvent}
                            variant="horizontal"
                            className="min-w-0 h-auto md:flex-1"
                        />
                        <ComingSoonCard className="min-w-0 p-3 gap-2 md:flex-1 md:p-8 md:gap-4" />
                    </div>
                ) : useWideLayout ? (
                    <div className="flex gap-4">
                        {events.map((event) => (
                            <EventGridCard
                                key={event.id}
                                eventInfo={event}
                                variant="horizontal"
                            />
                        ))}
                    </div>
                ) : (
                    <div
                        ref={trackRef}
                        className="flex gap-4 overflow-x-auto scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
                    >
                        {events.map((event) => (
                            <EventGridCard key={event.id} eventInfo={event} className="shrink-0 w-[280px]" />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

/* ========================================================= */
/* MAIN EVENTS SECTION COMPONENT */
/* ========================================================= */
export function EventsByFilterSection() {
    const [draft, setDraft] = useState<FilterState>(EMPTY_FILTERS);
    const [applied, setApplied] = useState<FilterState>(EMPTY_FILTERS);
    const [searchActive, setSearchActive] = useState(false);

    const [statesOpen, setStatesOpen] = useState(false);
    const [dateOpen, setDateOpen] = useState(false);
    const statesRef = useRef<HTMLDivElement>(null);
    const dateRef = useRef<HTMLDivElement>(null);

    // Close dropdowns on outside click
    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (statesRef.current && !statesRef.current.contains(e.target as Node)) {
                setStatesOpen(false);
            }
            if (dateRef.current && !dateRef.current.contains(e.target as Node)) {
                setDateOpen(false);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    const queryString = useMemo(() => buildQueryString(applied), [applied]);

    const { data, isLoading } = useGetPublicEventsQuery(queryString, {
        skip: !searchActive,
    });

    const searchedEvents = useMemo(() => data?.results ?? [], [data]);

    // ── Fetch for default state (Upcoming Events, grouped by state)
    const { data: upcomingData, isLoading: upcomingLoading } = useGetPublicEventsQuery(
        "status=upcoming&limit=100&page=1",
        { skip: searchActive }
    );

    const nswEvents = useMemo(
        () => (upcomingData?.results ?? []).filter(
            (e) => e.venue.state?.toUpperCase() === "NSW"
        ),
        [upcomingData]
    );

    const vicEvents = useMemo(
        () => (upcomingData?.results ?? []).filter(
            (e) => e.venue.state?.toUpperCase() === "VIC"
        ),
        [upcomingData]
    );

    const otherEvents = useMemo(
        () => (upcomingData?.results ?? []).filter((e) => {
            const state = e.venue.state?.toUpperCase() ?? "";
            return state !== "NSW" && state !== "VIC";
        }),
        [upcomingData]
    );

    const otherStatesLabel = useMemo(() => {
        const states: string[] = [];
        for (const e of otherEvents) {
            const state = e.venue.state?.toUpperCase() ?? "";
            if (state && !states.includes(state)) states.push(state);
        }
        if (states.length === 0) return "Other States";
        if (states.length === 1) return `Others (${states[0]})`;
        return `Others (${states.join(", ")})`;
    }, [otherEvents]);

    // ── Applied filter tags
    const tags: { key: string; label: string }[] = [];
    if (applied.keywords) tags.push({ key: "keywords", label: `"${applied.keywords}"` });
    applied.states.forEach((s) => tags.push({ key: `state:${s}`, label: s }));
    if (applied.date) tags.push({ key: "date", label: applied.date });

    const removeTag = (key: string) => {
        const updater = (prev: FilterState): FilterState => {
            if (key === "keywords") return { ...prev, keywords: "" };
            if (key === "date") return { ...prev, date: "" };
            if (key.startsWith("state:")) {
                const s = key.slice(6);
                return { ...prev, states: prev.states.filter((x) => x !== s) };
            }
            return prev;
        };
        setApplied(updater);
        setDraft(updater);
    };

    const handleApply = () => {
        setApplied(draft);
        setSearchActive(true);
    };

    const handleClearAll = () => {
        setDraft(EMPTY_FILTERS);
        setApplied(EMPTY_FILTERS);
        setSearchActive(false);
    };

    const toggleState = (state: string) => {
        setDraft((prev) => ({
            ...prev,
            states: prev.states.includes(state)
                ? prev.states.filter((s) => s !== state)
                : [...prev.states, state],
        }));
    };

    return (
        <section id="events-by-filter" className="relative w-full bg-[#faf8ef] overflow-hidden">

            {/* ================================================= */}
            {/* HERO SECTION */}
            {/* ================================================= */}
            <div className="w-full max-w-[80rem] mx-auto px-6 pt-5">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

                    {/* Left: Text & Search */}
                    <div className="flex flex-col gap-6">
                        <RevealWrapper>
                            <span className="text-[#f5a623] font-bold text-sm tracking-widest uppercase mb-2 block">
                                Events & Programs
                            </span>
                            <h1 className="text-4xl md:text-5xl font-extrabold text-[#1A1B3A] leading-[1.1] mb-4">
                                Find Your Next <br />
                                <span className="text-[#f5a623]">Amazing Event</span>
                            </h1>
                            <p className="text-gray-500 text-base max-w-md">
                                Discover and explore a wide range of events — from cultural festivals and community gatherings to professional conferences and more.
                            </p>
                        </RevealWrapper>

                        {/* Search Bar */}
                        <RevealWrapper>
                            <div className="bg-white rounded-3xl md:rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.06)] border border-gray-100 p-1.5 flex flex-col md:flex-row items-center gap-2 max-w-2xl mt-2">

                                {/* Keyword */}
                                <div className="flex-1 w-full flex items-center gap-2 px-4 py-2 border-b md:border-b-0 md:border-r border-gray-100">
                                    <Search className="size-4 text-gray-400 shrink-0" />
                                    <input
                                        type="text"
                                        value={draft.keywords}
                                        onChange={(e) => setDraft((prev) => ({ ...prev, keywords: e.target.value }))}
                                        onKeyDown={(e) => e.key === "Enter" && handleApply()}
                                        placeholder="Search events by keyword..."
                                        className="flex-1 bg-transparent text-sm outline-none placeholder:text-gray-400 text-gray-700"
                                    />
                                    {draft.keywords && (
                                        <button
                                            onClick={() => setDraft((prev) => ({ ...prev, keywords: "" }))}
                                            aria-label="Clear keyword"
                                            className="text-gray-400 hover:text-gray-600"
                                        >
                                            <X className="size-3.5" />
                                        </button>
                                    )}
                                </div>

                                {/* State Dropdown */}
                                <div ref={statesRef} className="relative w-full md:w-auto">
                                    <button
                                        onClick={() => { setStatesOpen((o) => !o); setDateOpen(false); }}
                                        className="flex items-center justify-between w-full md:w-auto gap-2 text-sm px-4 py-2 hover:bg-gray-50 rounded-full transition-colors whitespace-nowrap text-gray-600"
                                    >
                                        <MapPin className="size-4 text-gray-400" />
                                        <span className="flex-1 text-left truncate">{draft.states.length === 0 ? "State" : draft.states.join(", ")}</span>
                                        <ChevronDown className={cn("size-3.5 text-gray-400 transition-transform", statesOpen && "rotate-180")} />
                                    </button>
                                    {statesOpen && (
                                        <div className="absolute top-full mt-2 left-0 z-50 w-48 bg-white border border-gray-100 rounded-xl shadow-xl py-1">
                                            {AU_STATES.map((state) => (
                                                <button
                                                    key={state}
                                                    onClick={() => toggleState(state)}
                                                    className={cn(
                                                        "w-full flex items-center justify-between px-4 py-2 text-sm transition-colors",
                                                        draft.states.includes(state) ? "bg-orange-50 text-[#f5a623]" : "text-gray-700 hover:bg-gray-50"
                                                    )}
                                                >
                                                    <span>{state}</span>
                                                    {draft.states.includes(state) && <span className="text-[#f5a623] text-xs">✓</span>}
                                                </button>
                                            ))}
                                            {draft.states.length > 0 && (
                                                <button
                                                    onClick={() => setDraft((prev) => ({ ...prev, states: [] }))}
                                                    className="w-full px-4 py-2 text-xs text-gray-400 hover:text-gray-600 border-t border-gray-100 text-left"
                                                >
                                                    Clear states
                                                </button>
                                            )}
                                        </div>
                                    )}
                                </div>

                                {/* Date Dropdown */}
                                <div ref={dateRef} className="relative w-full md:w-auto">
                                    <button
                                        onClick={() => { setDateOpen((o) => !o); setStatesOpen(false); }}
                                        className="flex items-center justify-between w-full md:w-auto gap-2 text-sm px-4 py-2 hover:bg-gray-50 rounded-full transition-colors whitespace-nowrap text-gray-600"
                                    >
                                        <CalendarIcon className="size-4 text-gray-400" />
                                        <span className="flex-1 text-left truncate">{draft.date || "Date"}</span>
                                        <ChevronDown className={cn("size-3.5 text-gray-400 transition-transform", dateOpen && "rotate-180")} />
                                    </button>
                                    {dateOpen && (
                                        <div className="absolute top-full mt-2 left-0 z-50 w-40 bg-white border border-gray-100 rounded-xl shadow-xl py-1">
                                            {DATE_FILTER_OPTIONS.map((opt) => (
                                                <button
                                                    key={opt}
                                                    onClick={() => { setDraft((prev) => ({ ...prev, date: prev.date === opt ? "" : opt })); setDateOpen(false); }}
                                                    className={cn(
                                                        "w-full px-4 py-2 text-sm text-left transition-colors",
                                                        draft.date === opt ? "bg-orange-50 text-[#f5a623]" : "text-gray-700 hover:bg-gray-50"
                                                    )}
                                                >
                                                    {opt}
                                                </button>
                                            ))}
                                            {draft.date && (
                                                <button
                                                    onClick={() => { setDraft((prev) => ({ ...prev, date: "" })); setDateOpen(false); }}
                                                    className="w-full px-4 py-2 text-xs text-gray-400 hover:text-gray-600 border-t border-gray-100 text-left"
                                                >
                                                    Clear
                                                </button>
                                            )}
                                        </div>
                                    )}
                                </div>

                                {/* Search Button */}
                                <button
                                    onClick={handleApply}
                                    className="w-full md:w-auto flex items-center justify-center gap-2 bg-[#f5a623] hover:bg-[#e09610] text-white text-sm font-semibold px-6 py-2.5 rounded-full transition-colors whitespace-nowrap shadow-md shadow-orange-500/20"
                                >
                                    <Search className="size-4" />
                                    Search
                                </button>
                            </div>

                            {/* Active Tags */}
                            <div className="flex flex-wrap items-center gap-2 mt-3 min-h-[28px]">
                                {tags.length > 0 && (
                                    <>
                                        <span className="text-xs text-gray-400">Active:</span>
                                        {tags.map((tag) => (
                                            <span
                                                key={tag.key}
                                                className="inline-flex items-center gap-1 bg-orange-50 border border-orange-200 text-[#f5a623] text-xs rounded-full px-2.5 py-1"
                                            >
                                                {tag.label}
                                                <button
                                                    onClick={() => removeTag(tag.key)}
                                                    aria-label={`Remove ${tag.label}`}
                                                    className="hover:text-orange-800"
                                                >
                                                    <X className="size-3" />
                                                </button>
                                            </span>
                                        ))}
                                    </>
                                )}
                                {(tags.length > 0 || searchActive) && (
                                    <button
                                        onClick={handleClearAll}
                                        className="text-xs text-gray-400 hover:text-gray-600 underline ml-1"
                                    >
                                        Clear all
                                    </button>
                                )}
                            </div>
                        </RevealWrapper>
                    </div>

                    {/* Right: Image Collage */}
                    <RevealWrapper className="hidden lg:block relative h-[400px]">
                        {/* Main large image */}
                        <div className="absolute top-0 right-0 w-[70%] h-[280px] rounded-2xl overflow-hidden shadow-2xl rotate-2 z-10">
                            <Image
                                src="https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?q=80&w=1000&auto=format&fit=crop"
                                alt="Concert"
                                fill
                                sizes="(min-width: 1024px) 560px, 0px"
                                className="object-cover"
                            />
                        </div>
                        {/* Small image left */}
                        <div className="absolute bottom-10 left-0 w-[45%] h-[180px] rounded-2xl overflow-hidden shadow-xl -rotate-6 z-20 border-4 border-white">
                            <Image
                                src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1000&auto=format&fit=crop"
                                alt="Festival"
                                fill
                                sizes="(min-width: 1024px) 360px, 0px"
                                className="object-cover"
                            />
                        </div>
                        {/* Small image right bottom */}
                        <div className="absolute -bottom-5 right-10 w-[40%] h-[150px] rounded-2xl overflow-hidden shadow-xl rotate-3 z-20 border-4 border-white">
                            <Image
                                src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1000&auto=format&fit=crop"
                                alt="Conference"
                                fill
                                sizes="(min-width: 1024px) 320px, 0px"
                                className="object-cover"
                            />
                        </div>
                        {/* Sticker */}
                        <div className="absolute top-[60%] left-[35%] z-30 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg shadow-lg -rotate-6 border border-orange-100">
                            <p className="text-[#f5a623] font-bold text-sm italic">Good Vibes</p>
                            <p className="text-gray-500 text-xs font-medium">Great Moments</p>
                        </div>
                    </RevealWrapper>
                </div>
            </div>

            {/* ================================================= */}
            {/* EVENTS SECTION */}
            {/* ================================================= */}
            <div className="w-full max-w-[80rem] mx-auto px-6 pt-3 sm:pt-6 md:pt-12 pb-6 sm:pb-8 md:pb-12">
                <RevealWrapper className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-6 md:mb-8">
                    <div className="flex items-center gap-3">
                        <div className="w-1.5 h-8 bg-[#f5a623] rounded-full" />
                        <div>
                            <h2 className="text-2xl font-bold text-[#1A1B3A]">
                                {searchActive ? "Search Results" : "Upcoming Events"}
                            </h2>
                            <p className="text-sm text-gray-500">
                                {searchActive ? "Events matching your filters" : "Don't miss out on what's happening around you."}
                            </p>
                        </div>
                    </div>
                    <Link href="/events" className="shrink-0 whitespace-nowrap text-sm font-semibold text-[#f5a623] hover:text-[#e09610] flex items-center gap-1 transition-colors">
                        View All Events <ArrowRight className="size-4" />
                    </Link>
                </RevealWrapper>

                {/* ---------- SEARCH RESULTS (grid) ---------- */}
                {searchActive && (
                    <>
                        {/* Loading State */}
                        {isLoading && (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                {Array.from({ length: 4 }).map((_, i) => (
                                    <Skeleton key={i} className="h-[380px] rounded-xl" />
                                ))}
                            </div>
                        )}

                        {/* No Results State */}
                        {!isLoading && searchedEvents.length === 0 && (
                            <div className="min-h-[300px] flex flex-col items-center justify-center text-gray-400 bg-white rounded-2xl border border-dashed border-gray-200">
                                <Search className="size-10 mb-3 text-gray-300" />
                                <p className="text-sm">No events match your filters. Try adjusting or clearing them.</p>
                            </div>
                        )}

                        {/* Events Grid */}
                        {!isLoading && searchedEvents.length > 0 && (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                {searchedEvents.map((event) => (
                                    <EventGridCard key={event.id} eventInfo={event} />
                                ))}
                            </div>
                        )}
                    </>
                )}

                {/* ---------- DEFAULT: NSW / VIC ROWS ---------- */}
                {!searchActive && (
                    <div className="flex flex-col gap-8">
                        {(upcomingLoading || nswEvents.length > 0) && (
                            <RevealWrapper>
                                <StateEventsColumn
                                    title="NSW"
                                    events={nswEvents}
                                    isLoading={upcomingLoading}
                                />
                            </RevealWrapper>
                        )}
                        {(upcomingLoading || vicEvents.length > 0) && (
                            <RevealWrapper>
                                <StateEventsColumn
                                    title="VIC"
                                    events={vicEvents}
                                    isLoading={upcomingLoading}
                                />
                            </RevealWrapper>
                        )}
                        {(upcomingLoading || otherEvents.length > 0) && (
                            <RevealWrapper>
                                <StateEventsColumn
                                    title={otherStatesLabel}
                                    events={otherEvents}
                                    isLoading={upcomingLoading}
                                />
                            </RevealWrapper>
                        )}
                        {!upcomingLoading && nswEvents.length === 0 && vicEvents.length === 0 && (
                            <div className="min-h-[300px] flex flex-col items-center justify-center text-gray-400 bg-white rounded-2xl border border-dashed border-gray-200">
                                <CalendarIcon className="size-10 mb-3 text-gray-300" />
                                <p className="text-sm">No upcoming events right now. Check back soon.</p>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* ================================================= */}
            {/* BOTTOM BANNER */}
            {/* ================================================= */}
            <div className="w-full max-w-[80rem] mx-auto px-6 pb-8 sm:pb-12 md:pb-16">
                <RevealWrapper>
                    <div className="bg-[#f0f4f8] rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6 border border-blue-100/50">
                        <div className="flex items-center gap-4 min-w-0">
                            <div className="w-12 h-12 shrink-0 bg-white rounded-xl flex items-center justify-center shadow-sm">
                                <CalendarIcon className="size-6 text-[#1A1B3A]" />
                            </div>
                            <div className="min-w-0">
                                <h3 className="text-lg font-bold text-[#1A1B3A]">Hosting an Event?</h3>
                                <p className="text-sm text-gray-500">Let us help you create something amazing. Plan your event with us today.</p>
                            </div>
                        </div>
                        <Link
                            href="/contact"
                            className="w-full md:w-auto shrink-0 justify-center bg-[#1A1B3A] hover:bg-[#2a2b5a] text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors flex items-center gap-2 whitespace-nowrap shadow-md"
                        >
                            Contact Us <ArrowRight className="size-4" />
                        </Link>
                    </div>
                </RevealWrapper>
            </div>

        </section>
    );
}
