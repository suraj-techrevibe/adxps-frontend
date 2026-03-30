"use client";

import React, { useState, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import {
    Search,
    ChevronLeft,
    ChevronRight,
    ChevronDown,
    ArrowRight,
} from "lucide-react";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

import {
    eventFilterTabs,
    eventFilterDropdowns,
} from "@/constants/events-section";
import { EventCard } from "@/components/shared/event-card";
import { useGetPublicEventsQuery } from "@/store/api/eventApi";

// ── Debounce utility ────────────────────────────────────────────────────────
function useDebounce<T extends (...args: Parameters<T>) => void>(
    fn: T,
    delay: number
): T {
    const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
    return useCallback(
        (...args: Parameters<T>) => {
            if (timer.current) clearTimeout(timer.current);
            timer.current = setTimeout(() => fn(...args), delay);
        },
        [fn, delay]
    ) as T;
}

// ── Throttle utility ────────────────────────────────────────────────────────
function useThrottle<T extends (...args: Parameters<T>) => void>(
    fn: T,
    limit: number
): T {
    const lastCall = useRef<number>(0);
    return useCallback(
        (...args: Parameters<T>) => {
            const now = Date.now();
            if (now - lastCall.current >= limit) {
                lastCall.current = now;
                fn(...args);
            }
        },
        [fn, limit]
    ) as T;
}

export function EventsByFilterSection() {
    const router = useRouter();
    const [query, setQuery] = useState("");
    const [activeTab, setActiveTab] = useState("All");
    const [dropdownValues, setDropdownValues] = useState<Record<string, string>>(
        Object.fromEntries(eventFilterDropdowns.map((d) => [d.label, "All"]))
    );
    const [cardIndex, setCardIndex] = useState(0);
    const trackRef = useRef<HTMLDivElement>(null);

    const { data, isLoading } = useGetPublicEventsQuery("status=upcoming&limit=10&page=1");
    const events = data?.results ?? [];


    const scrollTrack = (index: number) => {
        const track = trackRef.current;
        if (!track) return;
        const card = track.children[index] as HTMLElement;
        if (!card) return;
        track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: "smooth" });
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

    // Debounced search — fires 400ms after the user stops typing
    const handleDebouncedSearch = useDebounce((value: string) => {
        console.log("[Debounced Search]", value);
    }, 400);

    // Throttled search — fires at most once every 300ms while typing
    const handleThrottledSearch = useThrottle((value: string) => {
        console.log("[Throttled Search]", value);
    }, 300);

    const handleQueryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setQuery(value);
        handleDebouncedSearch(value);
        handleThrottledSearch(value);
    };

    const handleSearchClick = () => {
        const params = new URLSearchParams();

        if (query.trim()) {
            params.set("keywords", query.trim());
        }

        // Map Location/Venue dropdown
        const location = dropdownValues["Location/ Venue"];
        if (location && location !== "All") {
            params.set("location", location);
        }

        // Map Date dropdown
        const dateFilter = dropdownValues["Date"];
        if (dateFilter === "Today") {
            params.set("date", format(new Date(), "yyyy-MM-dd"));
        }

        // Map active tab
        if (activeTab === "Free") {
            params.set("keywords", [params.get("keywords"), "free"].filter(Boolean).join(" "));
        }

        router.push(`/search${params.toString() ? `?${params.toString()}` : ""}`);
    };

    return (
        <section
            id="events-by-filter"
            className="relative w-full max-w-[80rem] mx-auto "
        >
            <div className="w-full py-12  px-6 md:px-0 flex flex-col gap-8">

                {/* Section header */}
                <RevealWrapper className="text-center flex flex-col gap-1">
                    <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-wide">
                        Events By Filter
                    </h2>
                    <p className="text-sm text-white/60">
                        At This Section You Can Search For Events By Multiple Filters
                    </p>
                </RevealWrapper>

                {/* Search bar */}
                <RevealWrapper>
                    <div className="flex items-center gap-3 bg-white/10 border border-white/20 rounded-sm px-4 py-3">
                        <Search className="size-4 text-white/50 shrink-0" />
                        <input
                            type="text"
                            value={query}
                            onChange={handleQueryChange}
                            placeholder="Event Name"
                            className="flex-1 bg-transparent text-white text-sm placeholder:text-white/40 outline-none"
                        />
                    </div>
                </RevealWrapper>

                {/* Filter tab pills */}
                <RevealWrapper>
                    <div className="flex items-center gap-2 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                        <button
                            className="shrink-0 border border-white/30 text-white rounded-sm p-2 hover:bg-white/10 transition-colors"
                            aria-label="Previous filter"
                        >
                            <ChevronLeft className="size-4" />
                        </button>

                        {eventFilterTabs.map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`shrink-0 px-6 py-2 text-sm font-medium rounded-sm transition-colors ${activeTab === tab
                                    ? "bg-[#f5a623] text-white"
                                    : "bg-[#f5a623]/20 text-white/80 hover:bg-[#f5a623]/40"
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}

                        <button
                            className="shrink-0 border border-white/30 text-white rounded-sm p-2 hover:bg-white/10 transition-colors"
                            aria-label="Next filter"
                        >
                            <ChevronRight className="size-4" />
                        </button>
                    </div>
                </RevealWrapper>

                {/* Dropdown row */}
                <RevealWrapper>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {eventFilterDropdowns.map((dropdown) => (
                            <div
                                key={dropdown.label}
                                className="flex flex-col gap-1"
                            >
                                <label className="text-xs text-white/60 font-medium">
                                    {dropdown.label}
                                </label>
                                <div className="relative">
                                    <select
                                        value={dropdownValues[dropdown.label]}
                                        onChange={(e) =>
                                            setDropdownValues((prev) => ({
                                                ...prev,
                                                [dropdown.label]: e.target.value,
                                            }))
                                        }
                                        className="w-full appearance-none bg-white/10 border border-white/20 text-white text-sm rounded-sm px-4 py-2.5 pr-8 outline-none cursor-pointer"
                                    >
                                        {dropdown.options.map((opt) => (
                                            <option key={opt} value={opt} className="bg-[#1e2a6e] text-white">
                                                {opt}
                                            </option>
                                        ))}
                                    </select>
                                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-white/50 pointer-events-none" />
                                </div>
                            </div>
                        ))}
                    </div>
                </RevealWrapper>

                {/* Search button */}
                <RevealWrapper>
                    <button
                        onClick={handleSearchClick}
                        className="w-full flex items-center justify-center gap-2 bg-[#f5a623] hover:bg-[#e09610] text-white text-sm font-semibold uppercase tracking-widest py-3 rounded-sm transition-colors"
                    >
                        <Search className="size-4" />
                        Search For Events
                    </button>
                </RevealWrapper>

                {/* Event cards slider */}
                <RevealWrapper>
                    <div className="flex flex-col gap-3">
                        {/* Prev / Next controls */}
                        <div className="flex items-center justify-end">


                            <div className="flex items-center gap-2">
                                <button
                                    onClick={prevCard}
                                    disabled={cardIndex === 0 || events.length === 0}
                                    aria-label="Previous"
                                    className="flex items-center justify-center w-8 h-8 rounded-md border border-border hover:border-[#f5a623] hover:text-[#f5a623] text-muted-foreground transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                                >
                                    <ChevronLeft className="size-4" />
                                </button>
                                <button
                                    onClick={nextCard}
                                    disabled={cardIndex >= events.length - 1 || events.length === 0}
                                    aria-label="Next"
                                    className="flex items-center justify-center w-8 h-8 rounded-md border border-border hover:border-[#f5a623] hover:text-[#f5a623] text-muted-foreground transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                                >
                                    <ChevronRight className="size-4" />
                                </button>
                            </div>
                        </div>

                        {/* Scrollable strip */}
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
                    </div>
                </RevealWrapper>

            </div>
        </section>
    );
}