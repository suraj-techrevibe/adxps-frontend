"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Calendar,
  MapPin,
  Search,
  X,
  Ticket,
  Sparkles,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { formatInTimeZone } from "date-fns-tz";

import { Button } from "@workspace/ui/components/button";
import { Skeleton } from "@workspace/ui/components/skeleton";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@workspace/ui/components/carousel";
import { CoverImage } from "@/components/shared/cover-image";
import { useGetPublicEventsQuery } from "@/store/api/eventApi";
import { EventInfo } from "@workspace/types/event";

const AUTO_SLIDE_INTERVAL_MS = 3000;

export function HeroSection() {
  const router = useRouter();
  const [eomSlideIndex, setEomSlideIndex] = useState(0);
  const [selectedRailEvent, setSelectedRailEvent] = useState<EventInfo | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const manualScrollRef = useRef(false);
  const manualScrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // 1. Fetch upcoming Events of the Month for the automatic slideshow
  const { data: upcomingEOMData, isLoading: upcomingEOMLoading } = useGetPublicEventsQuery(
    "status=upcoming&month=true&limit=10&sortBy=schedule.occurrences.0.start:asc"
  );

  // 2. Fallback: only fetched if there are ZERO upcoming Events of the Month entries
  const hasUpcomingEOM = (upcomingEOMData?.results ?? []).length > 0;
  const { data: pastEOMData, isLoading: pastEOMLoading } = useGetPublicEventsQuery(
    "status=past&month=true&limit=6",
    { skip: hasUpcomingEOM }
  );

  // 3. EOM events drive the automatic slideshow
  const { eomEvents, isPastFallback } = useMemo(() => {
    const now = Date.now();
    const upcoming = [...(upcomingEOMData?.results ?? [])].sort((a, b) => {
      const getNextStart = (event: EventInfo) => {
        const occurrence = event.schedule.occurrences.find(
          ({ end }) => new Date(end).getTime() >= now
        );
        if (!occurrence) return Number.POSITIVE_INFINITY;
        return Math.max(new Date(occurrence.start).getTime(), now);
      };
      return getNextStart(a) - getNextStart(b);
    });
    if (upcoming.length > 0) {
      return { eomEvents: upcoming, isPastFallback: false };
    }
    const past = [...(pastEOMData?.results ?? [])].sort((a, b) => {
      const aStart = a.schedule.occurrences.at(-1)?.start ?? "";
      const bStart = b.schedule.occurrences.at(-1)?.start ?? "";
      return new Date(bStart).getTime() - new Date(aStart).getTime();
    });
    if (past.length > 0) {
      return { eomEvents: past, isPastFallback: true };
    }
    return { eomEvents: [], isPastFallback: false };
  }, [upcomingEOMData?.results, pastEOMData?.results]);

  // 4. Fetch pinned events to append after the Events of the Month.
  const { data: featuredData, isLoading: featuredLoading } = useGetPublicEventsQuery(
    "status=upcoming&isFeatured=true&limit=10&sortBy=schedule.occurrences.0.start:asc"
  );

  const pinnedEvents = useMemo(
    () =>
      (featuredData?.results ?? []).filter(
        (featuredEvent) =>
          !eomEvents.some((eomEvent) => eomEvent.slug === featuredEvent.slug)
      ),
    [eomEvents, featuredData?.results]
  );

  // Keep the full rail ordered as EOM first, then pinned events.
  const railEvents = useMemo(() => {
    return [...eomEvents, ...pinnedEvents];
  }, [eomEvents, pinnedEvents]);

  const isShowingFeaturedInRail = pinnedEvents.length > 0;
  const isLoading =
    (upcomingEOMLoading && !upcomingEOMData) ||
    (!hasUpcomingEOM && pastEOMLoading && !pastEOMData) ||
    (featuredLoading && !featuredData);

  // Only EOM events participate in automatic rotation.
  useEffect(() => {
    if (eomEvents.length <= 1 || selectedRailEvent !== null) return;
    const interval = setInterval(() => {
      setEomSlideIndex((prev) => (prev + 1) % eomEvents.length);
    }, AUTO_SLIDE_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [eomEvents.length, selectedRailEvent]);

  useEffect(() => {
    if (selectedRailEvent || eomEvents.length === 0) return;
    carouselApi?.scrollTo(eomSlideIndex);
  }, [carouselApi, eomEvents.length, eomSlideIndex, selectedRailEvent]);

  useEffect(() => {
    if (!carouselApi) return;

    const previewScrolledEvent = () => {
      if (!manualScrollRef.current) return;
      const event = railEvents[carouselApi.selectedScrollSnap()];
      if (!event) return;

      setSelectedRailEvent(event);
      const selectedEomIndex = eomEvents.findIndex(
        (eomEvent) => eomEvent.slug === event.slug
      );
      if (selectedEomIndex >= 0) setEomSlideIndex(selectedEomIndex);
      manualScrollRef.current = false;
      if (manualScrollTimeoutRef.current) {
        clearTimeout(manualScrollTimeoutRef.current);
        manualScrollTimeoutRef.current = null;
      }
    };

    carouselApi.on("settle", previewScrolledEvent);
    return () => {
      carouselApi.off("settle", previewScrolledEvent);
    };
  }, [carouselApi, eomEvents, railEvents]);

  useEffect(
    () => () => {
      if (manualScrollTimeoutRef.current) {
        clearTimeout(manualScrollTimeoutRef.current);
      }
    },
    []
  );

  useEffect(() => {
    if (eomSlideIndex >= eomEvents.length && eomEvents.length > 0) {
      setEomSlideIndex(0);
    }
  }, [eomEvents.length, eomSlideIndex]);

  // Clicking outside a selected event resumes automatic slideshow rotation.
  useEffect(() => {
    if (!selectedRailEvent) return;

    const handleScreenClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      // Keep selection if clicking inside ticket cards or navigation actions
      if (target?.closest("button") || target?.closest("a") || target?.closest("input")) {
        return;
      }
      setSelectedRailEvent(null);
    };

    const timer = setTimeout(() => {
      window.addEventListener("click", handleScreenClick);
    }, 50);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("click", handleScreenClick);
    };
  }, [selectedRailEvent]);

  // Active event displayed in the billboard spotlight
  const activeEvent: EventInfo | null =
    selectedRailEvent ?? eomEvents[eomSlideIndex] ?? null;

  const backgroundEvent =
    activeEvent && (activeEvent.images?.[0] || activeEvent.cover) ? activeEvent : null;

  const isSelectedFeatured = Boolean(
    activeEvent && pinnedEvents.some((event) => event.slug === activeEvent.slug)
  );

  const badgeText = isSelectedFeatured
    ? "Highlighted Event"
    : isPastFallback
      ? "Past Event of the Month"
      : "Event of the Month";

  const railTitle = isShowingFeaturedInRail
    ? "Highlighted Events"
    : isPastFallback
      ? "Past Events of the Month"
      : "Events of the Month";

  // Derived spotlight fields
  const tz = activeEvent?.schedule?.timezone ?? "Australia/Sydney";
  const firstOccurrence = activeEvent?.schedule?.occurrences?.[0];
  const start = firstOccurrence?.start ? new Date(firstOccurrence.start) : null;
  const dateDisplay = start
    ? formatInTimeZone(start, tz, "EEE, dd MMM yyyy • hh:mm aa")
    : "";

  const minPrice =
    activeEvent?.tickets && activeEvent.tickets.length > 0
      ? Math.min(...activeEvent.tickets.map((t) => t.price))
      : 0;
  const priceLabel = activeEvent?.isFree
    ? "Free"
    : `${activeEvent?.currency ?? "AUD"} $${minPrice}`;

  const highlight = useMemo(() => {
    if (activeEvent?.hightlightText) return activeEvent.hightlightText;
    if (activeEvent?.description) {
      const stripped = activeEvent.description
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ")
        .trim();
      if (stripped) {
        return stripped.length > 150 ? `${stripped.slice(0, 150)}...` : stripped;
      }
    }
    return "Experience live performances, music, and unforgettable moments in Sydney and beyond.";
  }, [activeEvent]);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = searchQuery.trim();
    if (q) {
      router.push(`/search?keywords=${encodeURIComponent(q)}`);
    } else {
      router.push("/search");
    }
  }

  function selectRailEvent(index: number) {
    const event = railEvents[index];
    if (!event) return;

    setSelectedRailEvent(event);
    const selectedEomIndex = eomEvents.findIndex(
      (eomEvent) => eomEvent.slug === event.slug
    );
    if (selectedEomIndex >= 0) setEomSlideIndex(selectedEomIndex);
    manualScrollRef.current = false;
    if (manualScrollTimeoutRef.current) {
      clearTimeout(manualScrollTimeoutRef.current);
      manualScrollTimeoutRef.current = null;
    }
    carouselApi?.scrollTo(index);
  }

  function navigateRail(direction: -1 | 1) {
    if (railEvents.length === 0) return;
    const activeIndex = railEvents.findIndex(
      (event) => event.slug === activeEvent?.slug
    );
    const currentIndex = activeIndex >= 0 ? activeIndex : 0;
    const nextIndex =
      (currentIndex + direction + railEvents.length) % railEvents.length;
    selectRailEvent(nextIndex);
  }

  return (
    <section
      id="home"
      onClick={(e) => {
        if (!selectedRailEvent) return;
        const target = e.target as HTMLElement;
        if (!target.closest("button") && !target.closest("a") && !target.closest("input")) {
          setSelectedRailEvent(null);
        }
      }}
      className="relative w-full bg-[#0c0d14] flex flex-col justify-between overflow-hidden"
    >
      {/* ── Active event backdrop ── */}
      {backgroundEvent && (
        <Image
          src={backgroundEvent.images?.[0] ?? backgroundEvent.cover ?? ""}
          alt=""
          fill
          unoptimized
          priority
          fetchPriority="high"
          className="object-cover object-center scale-105"
        />
      )}

      {/* ── Multi-Layer Cinematic Gradient Overlays ── */}
      {/* 1. Base dark tint */}
      <div className="absolute inset-0 bg-black/45 z-1" />
      {/* 2. Left-to-right gradient for text legibility (desktop) */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0c0d14] via-[#0c0d14]/85 to-transparent z-1 hidden md:block" />
      {/* 3. Mobile top/bottom gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[#0c0d14] z-1 md:hidden" />
      {/* 4. Bottom fade into the page background */}
      <div className="absolute bottom-0 left-0 right-0 h-44 bg-gradient-to-t from-[#0c0d14] via-[#0c0d14]/80 to-transparent z-2" />

      {/* ── Content Container (Aligned with navbar and bottom bar container) ── */}
      <div className="relative z-10 w-full max-w-[80rem] mx-auto px-6 pt-4 pb-3 sm:py-6 md:py-8 flex-1 flex flex-col justify-between">
        {/* Loading Skeleton */}
        {isLoading ? (
          <div className="w-full max-w-3xl flex flex-col items-start gap-3 sm:gap-3.5 text-left pt-2 sm:pt-6 md:pt-8">
            <div className="flex gap-2 min-h-[28px] items-center">
              <Skeleton className="h-6 w-36 rounded-full bg-white/20" />
              <Skeleton className="h-6 w-24 rounded-full bg-white/20" />
            </div>
            <div className="w-full min-h-[58px] sm:min-h-[72px] md:min-h-[92px] lg:min-h-[110px] flex items-end">
              <Skeleton className="h-9 sm:h-11 md:h-14 w-3/4 rounded-lg bg-white/20" />
            </div>
            <div className="w-full min-h-[36px] sm:min-h-[44px] md:min-h-[52px] flex items-center">
              <Skeleton className="h-4 w-full max-w-2xl rounded bg-white/20" />
            </div>
            <div className="w-full min-h-[26px] sm:min-h-[30px] flex items-center gap-4">
              <Skeleton className="h-4 w-40 rounded bg-white/20" />
              <Skeleton className="h-4 w-32 rounded bg-white/20" />
            </div>
            <div className="flex gap-3 mt-1 h-11 items-center">
              <Skeleton className="h-11 w-36 rounded-xl bg-white/20" />
              <Skeleton className="h-11 w-32 rounded-xl bg-white/20" />
            </div>
          </div>
        ) : activeEvent ? (
          /* ── Main Event Spotlight (Cinema / Netflix Style) ── */
          <div className="w-full max-w-3xl flex flex-col items-start gap-3 sm:gap-3.5 text-left pt-2 sm:pt-6 md:pt-8">
            {/* Badges (Fixed height row) */}
            <div className="flex flex-wrap items-center gap-2 min-h-[28px]">
              <span className="inline-flex items-center gap-1.5 bg-[#f5a623] text-[#0c0d14] font-extrabold text-[11px] sm:text-xs uppercase tracking-wider px-3 py-1 rounded-full shadow-md shrink-0">
                <Sparkles className="size-3.5 fill-[#0c0d14]" />
                {badgeText}
              </span>
              {activeEvent.categories?.slice(0, 2).map((cat) => (
                <span
                  key={cat}
                  className="bg-white/15 backdrop-blur-md text-white text-[11px] sm:text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border border-white/20 shrink-0"
                >
                  {cat}
                </span>
              ))}
              <span className="bg-black/60 backdrop-blur-md text-[#f5a623] text-[11px] sm:text-xs font-bold px-2.5 py-1 rounded-full border border-[#f5a623]/40 shrink-0">
                {priceLabel}
              </span>
            </div>

            {/* Event Title with Fixed Min-Height and 2-line Clamp */}
            <div className="w-full min-h-[58px] sm:min-h-[72px] md:min-h-[92px] lg:min-h-[110px] flex items-end">
              <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15] drop-shadow-lg line-clamp-3">
                {activeEvent.title}
              </h1>
            </div>

            {/* Highlight/Description with Fixed Min-Height and 2-line Clamp */}
            <div className="w-full min-h-[36px] sm:min-h-[44px] md:min-h-[52px] flex items-center">
              <p className="text-xs sm:text-sm md:text-base text-white/85 leading-relaxed line-clamp-2 max-w-2xl drop-shadow">
                {highlight}
              </p>
            </div>

            {/* Event Details: Date, Time & Location (Fixed Min-Height Row) */}
            <div className="w-full min-h-[26px] sm:min-h-[30px] flex flex-wrap items-center gap-x-5 gap-y-1 text-xs sm:text-sm text-white/90">
              {dateDisplay && (
                <div className="flex items-center gap-1.5 shrink-0">
                  <Calendar className="size-4 text-[#f5a623] shrink-0" />
                  <span>{dateDisplay}</span>
                </div>
              )}
              {activeEvent.venue && (
                <div className="flex items-center gap-1.5 truncate">
                  <MapPin className="size-4 text-[#f5a623] shrink-0" />
                  <span className="truncate">
                    {activeEvent.venue.name}
                    {activeEvent.venue.city ? `, ${activeEvent.venue.city}` : ""}
                  </span>
                </div>
              )}
              {activeEvent.organizer?.name && (
                <span className="text-white/60 hidden sm:inline truncate">
                  Presented by{" "}
                  <span className="text-white font-medium">{activeEvent.organizer.name}</span>
                </span>
              )}
            </div>

            {/* Action Buttons (Fixed height) */}
            <div className="flex flex-wrap items-center gap-3 mt-1 h-11">
              <Link href={`/events/${activeEvent.slug}`} prefetch={false}>
                <Button className="bg-[#f5a623] hover:bg-[#e09610] text-[#0c0d14] font-extrabold px-6 sm:px-7 py-3 h-11 rounded-xl shadow-lg hover:shadow-orange-500/25 transition-all text-sm flex items-center gap-2">
                  <Ticket className="size-4" />
                  Get Tickets
                </Button>
              </Link>
              <Link href={`/events/${activeEvent.slug}`} prefetch={false}>
                <Button
                  variant="outline"
                  className="border-white/30 bg-white/10 hover:bg-white/20 text-white font-semibold px-5 sm:px-6 py-3 h-11 rounded-xl backdrop-blur-md transition-all text-sm flex items-center gap-2"
                >
                  View Details
                  <ArrowRight className="size-4" />
                </Button>
              </Link>
            </div>
          </div>
        ) : (
          <div className="max-w-xl text-left pt-12">
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-4">
              Discover Live Entertainment
            </h1>
            <p className="text-white/80 text-base mb-6">
              Browse concerts, cultural events, and festivals happening near you.
            </p>
            <Link href="/events">
              <Button className="bg-[#f5a623] text-black font-bold px-6 h-11 rounded-xl">
                Explore Events
              </Button>
            </Link>
          </div>
        )}

        {/* ── Lower Section: EOM and pinned event filmstrip + Search Bar ── */}
        <div className="w-full mt-3 sm:mt-6 pt-1 sm:pt-2">
          {/* Filmstrip Header & Carousel Indicators */}
          {railEvents.length > 0 && (
            <div className="flex items-center justify-between mb-2.5">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-4 bg-[#f5a623] rounded-full" />
                <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white/90">
                  {railTitle}
                </span>
                <span className="text-xs text-white/50">
                  ({railEvents.length})
                </span>
              </div>

              {railEvents.length > 1 && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => navigateRail(-1)}
                    aria-label="Previous event"
                    className="flex size-7 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:border-[#f5a623] hover:text-[#f5a623]"
                  >
                    <ChevronLeft className="size-4" />
                  </button>
                  {railEvents.map((event, i) => {
                    const isPillActive = activeEvent?.slug === event.slug;
                    return (
                      <button
                        key={event.slug ?? i}
                        type="button"
                        onClick={() => selectRailEvent(i)}
                        aria-label={`Go to event ${i + 1}`}
                        className={`transition-all duration-300 rounded-full ${
                          isPillActive
                            ? "w-6 h-1.5 bg-[#f5a623]"
                            : "w-1.5 h-1.5 bg-white/30 hover:bg-white/60"
                        }`}
                      />
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => navigateRail(1)}
                    aria-label="Next event"
                    className="flex size-7 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:border-[#f5a623] hover:text-[#f5a623]"
                  >
                    <ChevronRight className="size-4" />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Interactive Touch/Drag Carousel of Cinema Ticket Stub Cards */}
          {railEvents.length > 0 && (
            <Carousel
              setApi={setCarouselApi}
              onPointerDown={() => {
                manualScrollRef.current = true;
                if (manualScrollTimeoutRef.current) {
                  clearTimeout(manualScrollTimeoutRef.current);
                }
              }}
              onPointerUp={() => {
                manualScrollTimeoutRef.current = setTimeout(() => {
                  manualScrollRef.current = false;
                  manualScrollTimeoutRef.current = null;
                }, 1000);
              }}
              onPointerCancel={() => {
                manualScrollRef.current = false;
                if (manualScrollTimeoutRef.current) {
                  clearTimeout(manualScrollTimeoutRef.current);
                  manualScrollTimeoutRef.current = null;
                }
              }}
              onKeyDownCapture={(event) => {
                if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") {
                  return;
                }
                manualScrollRef.current = true;
                if (manualScrollTimeoutRef.current) {
                  clearTimeout(manualScrollTimeoutRef.current);
                }
                manualScrollTimeoutRef.current = setTimeout(() => {
                  manualScrollRef.current = false;
                  manualScrollTimeoutRef.current = null;
                }, 1000);
              }}
              opts={{
                align: "start",
                containScroll: "trimSnaps",
                dragFree: true,
                slidesToScroll: 1,
              }}
              className="w-full"
            >
              <CarouselContent className="-ml-3.5 py-2 -mx-1 px-1">
                {railEvents.map((event, idx) => {
                  const isSelected = activeEvent?.slug === event.slug;
                  const thumb = event.cover || event.images?.[0];
                  const tz = event.schedule?.timezone ?? "UTC";
                  const firstOcc = event.schedule?.occurrences?.[0];
                  const dateObj = firstOcc?.start ? new Date(firstOcc.start) : null;
                  const dateLabel = dateObj ? formatInTimeZone(dateObj, tz, "MMM d") : null;
                  const minPrice = event.isFree
                    ? "Free"
                    : event.tickets && event.tickets.length > 0
                      ? `${event.currency ?? "$"}${Math.min(...event.tickets.map((t) => t.price))}`
                      : null;
                  const venueShort = event.venue?.city
                    ? event.venue.city
                    : event.venue?.name
                      ? event.venue.name
                      : "TBA";

                  return (
                    <CarouselItem key={event.slug} className="pl-3.5 basis-auto">
                      <button
                        type="button"
                        onClick={() => {
                          if (selectedRailEvent?.slug === event.slug) {
                            setSelectedRailEvent(null);
                            manualScrollRef.current = false;
                            if (manualScrollTimeoutRef.current) {
                              clearTimeout(manualScrollTimeoutRef.current);
                              manualScrollTimeoutRef.current = null;
                            }
                          } else {
                            selectRailEvent(idx);
                          }
                        }}
                        className={`group shrink-0 snap-start text-left transition-all duration-300 rounded-xl overflow-hidden focus:outline-none w-[280px] sm:w-[310px] md:w-[330px] h-[92px] sm:h-[96px] flex items-stretch border ${
                          isSelected
                            ? "bg-[#181a26]/95 backdrop-blur-md border-[#f5a623] shadow-lg shadow-orange-500/20 ring-1 ring-[#f5a623] scale-[1.02]"
                            : "bg-[#12131c]/75 backdrop-blur-sm border-white/10 hover:border-white/30 hover:bg-[#181a26]/85 opacity-80 hover:opacity-100"
                        }`}
                      >
                        {/* Left: Event Artwork Thumbnail (Substantial proportion, no slit) */}
                        <div className="relative w-24 sm:w-28 shrink-0 bg-zinc-900 overflow-hidden">
                          <CoverImage
                            src={thumb}
                            alt={event.title}
                            sizes="112px"
                            className="absolute inset-0"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                          {/* Active indicator dot */}
                          {isSelected && (
                            <div className="absolute top-1.5 left-1.5 z-10 size-2 bg-[#f5a623] rounded-full shadow-sm animate-pulse" />
                          )}
                        </div>

                        {/* Center: Ticket Perforation Divider with subtle notches */}
                        <div className="relative w-0 border-r border-dashed border-white/20 flex flex-col justify-between items-center my-2">
                          <div className="absolute -top-3.5 -left-1.5 size-3 rounded-full bg-[#0c0d14]" />
                          <div className="absolute -bottom-3.5 -left-1.5 size-3 rounded-full bg-[#0c0d14]" />
                        </div>

                        {/* Right: Ticket Info Body */}
                        <div className="flex-1 p-2 sm:p-2.5 flex flex-col justify-between min-w-0 pl-3">
                          <div>
                            {/* Top: Date & Price Pill */}
                            <div className="flex items-center justify-between gap-1 mb-1">
                              {dateLabel ? (
                                <span className="text-[10px] font-extrabold text-[#f5a623] uppercase tracking-wider truncate">
                                  {dateLabel}
                                </span>
                              ) : (
                                <span className="text-[10px] font-medium text-white/50">
                                  Upcoming
                                </span>
                              )}
                              {minPrice && (
                                <span className="text-[10px] font-bold text-white/90 bg-white/10 px-1.5 py-0.5 rounded shrink-0">
                                  {minPrice}
                                </span>
                              )}
                            </div>

                            {/* Title: 2 lines with high legibility */}
                            <p className="text-[11px] sm:text-xs font-bold text-white leading-tight line-clamp-2 group-hover:text-[#ffd27a] transition-colors">
                              {event.title}
                            </p>
                          </div>

                          {/* Bottom: Venue / City */}
                          <p className="text-[10px] text-white/60 truncate flex items-center gap-1 mt-1">
                            <MapPin className="size-2.5 text-[#f5a623] shrink-0" />
                            <span className="truncate">{venueShort}</span>
                          </p>
                        </div>
                      </button>
                    </CarouselItem>
                  );
                })}
              </CarouselContent>
            </Carousel>
          )}

          {/* Compact Search Events Field & Organiser Portal Link Row */}
          <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 mt-3 sm:mt-5 pt-3 sm:pt-4 border-t border-white/10">
            {/* Compact Search Bar */}
            <form onSubmit={handleSearch} className="w-full sm:max-w-md">
              <div className="relative flex items-center bg-white/10 backdrop-blur-md border border-white/20 rounded-full p-1 focus-within:border-[#f5a623] focus-within:bg-white/15 transition-all shadow-md">
                <Search className="size-4 text-white/60 ml-3 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search events, artists, venues..."
                  className="flex-1 bg-transparent text-xs sm:text-sm text-white placeholder:text-white/50 px-2.5 py-1 outline-none min-w-0"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="text-white/50 hover:text-white p-1 mr-1 transition-colors"
                    aria-label="Clear search"
                  >
                    <X className="size-3.5" />
                  </button>
                )}
                <Button
                  type="submit"
                  size="sm"
                  className="bg-[#f5a623] hover:bg-[#e09610] text-[#0c0d14] rounded-full px-4 h-7 text-xs font-bold shrink-0 shadow-sm"
                >
                  Search
                </Button>
              </div>
            </form>

            {/* Organiser Portal Link */}
            <div className="flex items-center gap-2 text-xs text-white/70">
              <span>Are you an event organiser?</span>
              <Link
                href="/organiser/login"
                prefetch={false}
                className="font-semibold text-[#ffd27a] underline-offset-4 hover:underline"
              >
                Enter Organiser Portal →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
