"use client";

import React, { useState, useRef, useMemo, useEffect } from "react";
import {
    Search,
    ChevronLeft,
    ChevronRight,
    ChevronDown,
    X,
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
import { EventCard } from "@/components/shared/event-card";
import { useGetPublicEventsQuery } from "@/store/api/eventApi";
import { Skeleton } from "@workspace/ui/components/skeleton";

// ─── Types
type FilterState = {
    keywords: string;
    states: string[];
    date: string;
};

const EMPTY_FILTERS: FilterState = {
    keywords: "",
    states: [],
    date: "",
};

// ─── Build query string from applied filters
function buildQueryString(f: FilterState, hasFilters: boolean): string {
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

// ─── Component
export function EventsByFilterSection() {
    // Draft filter state (what user is currently configuring)
    const [draft, setDraft] = useState<FilterState>(EMPTY_FILTERS);
    // Applied filter state (what we actually query)
    const [applied, setApplied] = useState<FilterState>(EMPTY_FILTERS);

    const [statesOpen, setStatesOpen] = useState(false);
    const [dateOpen, setDateOpen] = useState(false);
    const statesRef = useRef<HTMLDivElement>(null);
    const dateRef = useRef<HTMLDivElement>(null);

    const trackRef = useRef<HTMLDivElement>(null);
    const [cardIndex, setCardIndex] = useState(0);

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

    const hasFilters = !!(applied.keywords || applied.states.length > 0 || applied.date);

    const queryString = useMemo(
        () => buildQueryString(applied, hasFilters),
        [applied, hasFilters]
    );

    const { data, isLoading } = useGetPublicEventsQuery(queryString);

    const events = useMemo(() => {
        const allEvents = data?.results ?? [];
        // Sort featured events first - create a copy to avoid mutating readonly array
        return [...allEvents].sort((a, b) => {
            const aFeatured = a.isFeatured ? 1 : 0;
            const bFeatured = b.isFeatured ? 1 : 0;
            return bFeatured - aFeatured;
        });
    }, [data]);

    // ── Applied filter tags
    const tags: { key: string; label: string }[] = [];
    if (applied.keywords) tags.push({ key: "keywords", label: `"${applied.keywords}"` });
    applied.states.forEach((s) => tags.push({ key: `state:${s}`, label: s }));
    if (applied.date) tags.push({ key: "date", label: applied.date });

    const removeTag = (key: string) => {
        setApplied((prev) => {
            if (key === "keywords") return { ...prev, keywords: "" };
            if (key === "date") return { ...prev, date: "" };
            if (key.startsWith("state:")) {
                const s = key.slice(6);
                return { ...prev, states: prev.states.filter((x) => x !== s) };
            }
            return prev;
        });
        setDraft((prev) => {
            if (key === "keywords") return { ...prev, keywords: "" };
            if (key === "date") return { ...prev, date: "" };
            if (key.startsWith("state:")) {
                const s = key.slice(6);
                return { ...prev, states: prev.states.filter((x) => x !== s) };
            }
            return prev;
        });
    };

    const handleApply = () => {
        setApplied(draft);
        setCardIndex(0);
    };

    const handleClearAll = () => {
        setDraft(EMPTY_FILTERS);
        setApplied(EMPTY_FILTERS);
        setCardIndex(0);
    };

    const toggleState = (state: string) => {
        setDraft((prev) => ({
            ...prev,
            states: prev.states.includes(state)
                ? prev.states.filter((s) => s !== state)
                : [...prev.states, state],
        }));
    };

    // ── Scroll
    const scrollTrack = (index: number) => {
        const track = trackRef.current;
        if (!track) return;
        const card = track.children[index] as HTMLElement;
        if (card) track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: "smooth" });
    };

    const prevCard = () => {
        const next = Math.max(0, cardIndex - 1);
        setCardIndex(next);
        scrollTrack(next);
    };

    const nextCard = () => {
        const next = Math.min(events.length - 1, cardIndex + 1);
        setCardIndex(next);
        scrollTrack(next);
    };

    return (
        <section
            id="events-by-filter"
            className="relative w-full max-w-[80rem] mx-auto"
        >
            <div className="w-full py-12 px-6 md:px-0 flex flex-col gap-8">

                {/* Section header */}
                <RevealWrapper className="text-center flex flex-col gap-1">
                    <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-wide">
                        Find Your Event
                    </h2>
                    <p className="text-sm text-white/60">
                        Search by keyword, state, date — or combine multiple filters
                    </p>
                </RevealWrapper>

                {/* Search + filters row */}
                <RevealWrapper>
                    <div className="flex flex-wrap items-center gap-2">

                        {/* Search input */}
                        <div className="flex-1 min-w-[180px] flex items-center gap-2 bg-white/10 border border-white/20 rounded-sm px-3 py-2">
                            <Search className="size-4 text-white/50 shrink-0" />
                            <input
                                type="text"
                                value={draft.keywords}
                                onChange={(e) => setDraft((prev) => ({ ...prev, keywords: e.target.value }))}
                                onKeyDown={(e) => e.key === "Enter" && handleApply()}
                                placeholder="Search events…"
                                className="flex-1 bg-transparent text-white text-sm placeholder:text-white/40 outline-none"
                            />
                            {draft.keywords && (
                                <button onClick={() => setDraft((prev) => ({ ...prev, keywords: "" }))} className="text-white/40 hover:text-white">
                                    <X className="size-3.5" />
                                </button>
                            )}
                        </div>

                        {/* State multi-select dropdown */}
                        <div ref={statesRef} className="relative">
                            <button
                                onClick={() => { setStatesOpen((o) => !o); setDateOpen(false); }}
                                className="flex items-center gap-2 bg-white/10 border border-white/20 text-white text-sm rounded-sm px-3 py-2 hover:bg-white/15 transition-colors whitespace-nowrap"
                            >
                                <span>
                                    {draft.states.length === 0 ? "State" : draft.states.join(", ")}
                                </span>
                                <ChevronDown className={`size-3.5 text-white/50 transition-transform ${statesOpen ? "rotate-180" : ""}`} />
                            </button>

                            {statesOpen && (
                                <div className="absolute top-full mt-1 left-0 z-50 w-52 bg-[#1a2260] border border-white/20 rounded-sm shadow-lg py-1">
                                    {AU_STATES.map((state) => (
                                        <button
                                            key={state}
                                            onClick={() => toggleState(state)}
                                            className={`w-full flex items-center justify-between px-4 py-2 text-sm transition-colors ${draft.states.includes(state) ? "bg-[#f5a623]/20 text-[#f5a623]" : "text-white/80 hover:bg-white/10"}`}
                                        >
                                            <span>{state}</span>
                                            {draft.states.includes(state) && <span className="text-[#f5a623] text-xs">✓</span>}
                                        </button>
                                    ))}
                                    {draft.states.length > 0 && (
                                        <button
                                            onClick={() => setDraft((prev) => ({ ...prev, states: [] }))}
                                            className="w-full px-4 py-2 text-xs text-white/40 hover:text-white/70 border-t border-white/10 text-left"
                                        >
                                            Clear states
                                        </button>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Date dropdown */}
                        <div ref={dateRef} className="relative">
                            <button
                                onClick={() => { setDateOpen((o) => !o); setStatesOpen(false); }}
                                className="flex items-center gap-2 bg-white/10 border border-white/20 text-white text-sm rounded-sm px-3 py-2 hover:bg-white/15 transition-colors whitespace-nowrap"
                            >
                                <span>{draft.date || "Date"}</span>
                                <ChevronDown className={`size-3.5 text-white/50 transition-transform ${dateOpen ? "rotate-180" : ""}`} />
                            </button>

                            {dateOpen && (
                                <div className="absolute top-full mt-1 left-0 z-50 w-36 bg-[#1a2260] border border-white/20 rounded-sm shadow-lg py-1">
                                    {DATE_FILTER_OPTIONS.map((opt) => (
                                        <button
                                            key={opt}
                                            onClick={() => { setDraft((prev) => ({ ...prev, date: prev.date === opt ? "" : opt })); setDateOpen(false); }}
                                            className={`w-full px-4 py-2 text-sm text-left transition-colors ${draft.date === opt ? "bg-[#f5a623]/20 text-[#f5a623]" : "text-white/80 hover:bg-white/10"}`}
                                        >
                                            {opt}
                                        </button>
                                    ))}
                                    {draft.date && (
                                        <button
                                            onClick={() => { setDraft((prev) => ({ ...prev, date: "" })); setDateOpen(false); }}
                                            className="w-full px-4 py-2 text-xs text-white/40 hover:text-white/70 border-t border-white/10 text-left"
                                        >
                                            Clear
                                        </button>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Apply */}
                        <button
                            onClick={handleApply}
                            className="flex items-center gap-2 bg-[#f5a623] hover:bg-[#e09610] text-white text-sm font-semibold px-5 py-2 rounded-sm transition-colors whitespace-nowrap"
                        >
                            <Search className="size-3.5" />
                            Search
                        </button>

                        {/* Reset */}
                        {tags.length > 0 && (
                            <button
                                onClick={handleClearAll}
                                className="flex items-center gap-1.5 border border-white/20 text-white/60 hover:text-white hover:border-white/40 text-sm px-4 py-2 rounded-sm transition-colors"
                            >
                                <X className="size-3.5" />
                                Reset
                            </button>
                        )}
                    </div>

                    <div className="min-h-[32px] flex flex-wrap items-center gap-2 mt-3">
                        {tags.length > 0 && (
                            <>
                                <span className="text-xs text-white/50">Active:</span>
                                {tags.map((tag) => (
                                    <span
                                        key={tag.key}
                                        className="inline-flex items-center gap-1 bg-[#f5a623]/20 border border-[#f5a623]/40 text-[#f5a623] text-xs rounded-sm px-2 py-0.5"
                                    >
                                        {tag.label}
                                        <button onClick={() => removeTag(tag.key)} aria-label={`Remove ${tag.label}`} className="hover:text-white">
                                            <X className="size-3" />
                                        </button>
                                    </span>
                                ))}
                            </>
                        )}
                    </div>
                </RevealWrapper>



                {/* Event cards slider */}
                <RevealWrapper>
                    <div className="flex flex-col gap-3 min-h-[340px]">
                        {/* Controls row */}
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-white/50">
                                {isLoading
                                    ? "Loading…"
                                    : events.length === 0
                                        ? "No events found"
                                        : `${events.length} event${events.length !== 1 ? "s" : ""} found`}
                            </p>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={prevCard}
                                    disabled={cardIndex === 0 || events.length === 0}
                                    aria-label="Previous"
                                    className="flex items-center justify-center w-8 h-8 rounded-sm border border-white/20 hover:border-[#f5a623] hover:text-[#f5a623] text-white/60 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                                >
                                    <ChevronLeft className="size-4" />
                                </button>
                                <button
                                    onClick={nextCard}
                                    disabled={cardIndex >= events.length - 1 || events.length === 0}
                                    aria-label="Next"
                                    className="flex items-center justify-center w-8 h-8 rounded-sm border border-white/20 hover:border-[#f5a623] hover:text-[#f5a623] text-white/60 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                                >
                                    <ChevronRight className="size-4" />
                                </button>
                            </div>
                        </div>

                        {/* Skeleton */}
                        {isLoading ? (
                            <div className="flex gap-4 overflow-hidden">
                                {Array.from({ length: 4 }).map((_, i) => (
                                    <Skeleton key={i} className="shrink-0 w-[220px] h-[320px] rounded-sm" />
                                ))}
                            </div>
                        ) : events.length === 0 ? (
                            <div className="min-h-[410px] flex items-center justify-center text-white/40 text-sm">
                                No events match your filters. Try adjusting or clearing them.
                            </div>
                        ) : (
                            /* Scrollable strip */
                            <div
                                ref={trackRef}
                                className="flex gap-4 overflow-x-auto scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
                            >
                                {events.map((event) => (
                                    <div key={event.id} className="shrink-0 w-[220px]">
                                        <EventCard eventInfo={event} status="upcoming" />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </RevealWrapper>

            </div>
        </section>
    );
}
