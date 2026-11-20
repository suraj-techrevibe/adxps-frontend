"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";
import { EventCard } from "@/components/shared/event-card";
import { useGetPublicEventsQuery } from "@/store/api/eventApi";
import { Skeleton } from "@workspace/ui/components/skeleton";

const VISIBLE = 10; // cards visible at a time

const PastEvents = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const trackRef = useRef<HTMLDivElement>(null);

    const { data, isLoading } = useGetPublicEventsQuery("status=past&limit=10&page=1");
    const events = data?.results ?? [];

    const totalDots = Math.ceil(events.length / VISIBLE);

    const prev = () => {
        const next = Math.max(0, activeIndex - 1);
        setActiveIndex(next);
        scrollTrack(next);
    };

    const next = () => {
        const next = Math.min(Math.max(0, events.length - 1), activeIndex + 1);
        setActiveIndex(next);
        scrollTrack(next);
    };

    const scrollTrack = (index: number) => {
        const track = trackRef.current;
        if (!track) return;
        const card = track.children[index] as HTMLElement;
        if (!card) return;
        track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: "smooth" });
    };

    const dotIndex = Math.floor(activeIndex / VISIBLE);

    return (
        <section
            id="past-events"
            className="relative w-full max-w-[80rem] mx-auto"
        >
            <div className="w-full py-12 sm:py-12 lg:py-16">
                <div className="flex flex-col gap-4 w-full px-6 py-8 rounded-xl">

                    {/* ── Header row ── */}
                    <RevealWrapper>
                        <div className="flex items-center justify-between">
                            {/* Left: title + view all */}
                            <div className="flex items-center gap-3">
                                <h3 className="text-base font-semibold text-foreground">
                                    Past Events
                                </h3>
                                <Link
                                    prefetch={false}
                                    href="/search?status=past"
                                    className="flex items-center gap-1 text-sm font-medium text-[#f5a623] hover:underline"
                                >
                                    View All
                                    <ArrowRight className="size-3.5" />
                                </Link>
                            </div>

                            {/* Right: arrows + dots */}
                            <div className="flex flex-col items-end gap-1.5">
                                <div className="flex gap-2">
                                    <button
                                        onClick={prev}
                                        disabled={activeIndex === 0 || events.length === 0}
                                        aria-label="Previous"
                                        className="flex items-center justify-center w-8 h-8 rounded-md border border-border hover:border-[#f5a623] hover:text-[#f5a623] text-muted-foreground transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                                    >
                                        <ChevronLeft className="size-4" />
                                    </button>
                                    <button
                                        onClick={next}
                                        disabled={activeIndex >= events.length - 1 || events.length === 0}
                                        aria-label="Next"
                                        className="flex items-center justify-center w-8 h-8 rounded-md border border-border hover:border-[#f5a623] hover:text-[#f5a623] text-muted-foreground transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                                    >
                                        <ChevronRight className="size-4" />
                                    </button>
                                </div>

                                {/* Dot indicators */}
                                <div className="flex gap-1.5 items-center">
                                    {Array.from({ length: totalDots }).map((_, i) => (
                                        <button
                                            key={i}
                                            onClick={() => {
                                                const idx = i * VISIBLE;
                                                setActiveIndex(idx);
                                                scrollTrack(idx);
                                            }}
                                            aria-label={`Go to page ${i + 1}`}
                                            className={`rounded-full transition-all duration-300 ${i === dotIndex
                                                ? "w-5 h-1.5 bg-[#f5a623]"
                                                : "w-1.5 h-1.5 bg-[#1e2a6e]/20"
                                                }`}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </RevealWrapper>

                    {/* ── Cards strip ── */}
                    <div
                        ref={trackRef}
                        className="flex gap-4 overflow-x-auto scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
                    >
                        {
                            isLoading ? (
                                <div className="flex gap-4 overflow-hidden">
                                    {Array.from({ length: 6 }).map((_, i) => (
                                        <Skeleton key={i} className="shrink-0 w-[260px] sm:w-[280px] h-[260px] rounded-2xl" />
                                    ))}
                                </div>
                            ) : (
                                events.map((event) => (
                                    <div key={event.id} className="shrink-0 w-[260px] sm:w-[280px]">
                                        <EventCard eventInfo={event} status="ended" />
                                    </div>
                                )
                                ))
                        }
                    </div>

                </div>

            </div>

        </section>
    );
};

export default PastEvents;