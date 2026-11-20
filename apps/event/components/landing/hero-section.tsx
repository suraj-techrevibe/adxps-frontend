"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LayoutGrid, MapPin, Search, ChevronDown } from "lucide-react";
import { useForm } from "react-hook-form";

import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";
import { Button } from "@workspace/ui/components/button";

const HERO_SLIDES = [
  {
    heading: "Embrace the Experience.",
    subheading:
      "Step into moments of music, devotion, and togetherness that create a deeper connection beyond the ordinary.",

    backgroundImage:
      "https://images.unsplash.com/photo-1582806664687-a4ba81073056?q=80&w=2070",
  },
  {
    heading: "Moments That Truly Matter",
    subheading:
      "From peaceful gatherings to powerful performances, discover events that inspire, uplift, and stay with you forever.",
    backgroundImage:
      "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=2070&q=80",
  },
  {
    heading: "Bringing People Together.",
    subheading:
      "We specialize in creating memorable events that celebrate life's most extraordinary moments.",
    backgroundImage:
      "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=2070&q=80",
  },
] as const;

const SLIDE_INTERVAL_MS = 3000;

const eventTypes = {
  label: "Event Type",
  options: [
    { label: "Music", value: "Music" },
    { label: "Performing & Visual Arts", value: "Art" },
    { label: "Community/ Cultural", value: "Community" },
    { label: "Business/ Corporate Events", value: "Business" },
  ],
};

export type LocationOption = {
  label: string;
  value: string;
  location: string;
  group: string;
};

export const locationOptions: LocationOption[] = [
  {
    label: "Sydney, New South Wales",
    value: "sydney-nsw",
    location: "Sydney",
    group: "New South Wales (NSW)",
  },
  {
    label: "Melbourne, Victoria",
    value: "melbourne-vic",
    location: "Melbourne",
    group: "Victoria (VIC)",
  },
  {
    label: "Brisbane, Queensland",
    value: "brisbane-qld",
    location: "Brisbane",
    group: "Queensland (QLD)",
  },
  {
    label: "Perth, Western Australia",
    value: "perth-wa",
    location: "Perth",
    group: "Western Australia (WA)",
  },
  {
    label: "Adelaide, South Australia",
    value: "adelaide-sa",
    location: "Adelaide",
    group: "South Australia (SA)",
  },
  {
    label: "Hobart, Tasmania",
    value: "hobart-tas",
    location: "Hobart",
    group: "Tasmania (TAS)",
  },
  {
    label: "Canberra, ACT",
    value: "canberra-act",
    location: "Canberra",
    group: "Australian Capital Territory (ACT)",
  },
  {
    label: "Darwin, Northern Territory",
    value: "darwin-nt",
    location: "Darwin",
    group: "Northern Territory (NT)",
  },
];

export function HeroSection() {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);
  const [whatOpen, setWhatOpen] = useState(false);
  const [whereOpen, setWhereOpen] = useState(false);
  const whatRef = useRef<HTMLDivElement>(null);
  const whereRef = useRef<HTMLDivElement>(null);

  const { register, handleSubmit, setValue, watch } = useForm<{
    eventType: string;
    location: string;
    date: string;
  }>();

  const selectedType = watch("eventType");
  const selectedLocation = watch("location");

  // Auto-advance slides
  useEffect(() => {
    const id = setInterval(() => {
      setActiveIndex((i) => (i + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => clearInterval(id);
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (whatRef.current && !whatRef.current.contains(e.target as Node))
        setWhatOpen(false);
      if (whereRef.current && !whereRef.current.contains(e.target as Node))
        setWhereOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function onSubmit(data: {
    eventType: string;
    location: string;
    date: string;
  }) {
    const params = new URLSearchParams();
    if (data.eventType) params.set("category", data.eventType);
    if (data.location) {
      const locationCity = locationOptions.find(
        (o) => o.value === data.location,
      )?.location;
      if (locationCity) params.set("location", locationCity);
    }
    if (data.date) params.set("dateFrom", data.date);
    router.push(`/search?${params.toString()}`);
  }

  return (
    <section
      id="home"
      className="relative w-full min-h-[calc(100dvh-4.5rem-1px)] flex flex-col items-center justify-center overflow-hidden"
    >
      {/* ── Sliding backgrounds ── */}
      {HERO_SLIDES.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${i === activeIndex ? "opacity-100" : "opacity-0"}`}
        >
          <Image
            src={slide.backgroundImage}
            alt={slide.heading}
            fill
            unoptimized
            className="object-cover object-center"
            priority={i === 0}
          />
        </div>
      ))}
      {/* Single shared dark overlay — avoids double-dark flash during crossfade */}
      <div className="absolute inset-0 z-1 bg-black/60" />

      {/* ── Content ── */}
      <div className="relative z-10 w-full max-w-[80rem] mx-auto px-6 py-20 sm:py-12 lg:py-16 flex flex-col items-center gap-8 text-center">
        {/* Heading + subheading — CSS opacity crossfade, no remount */}
        <div className="relative flex flex-col items-center gap-4 max-w-5xl w-full">
          {/* Headings stacked in one grid cell */}
          <RevealWrapper
            delay={0.1}
            duration={0.8}
            animateOnView={false}
            initialState={{ opacity: 0, y: -20 }}
            finalState={{ opacity: 1, y: 0 }}
            className="grid w-full"
          >
            {HERO_SLIDES.map((slide, i) => (
              <h1
                key={i}
                className={`[grid-area:1/1] scroll-m-20 text-4xl md:text-6xl font-serif font-normal text-white leading-tight transition-opacity duration-700 text-center ${
                  i === activeIndex
                    ? "opacity-100"
                    : "opacity-0 pointer-events-none"
                }`}
              >
                {slide.heading}
              </h1>
            ))}
          </RevealWrapper>
          {/* Subheadings stacked in one grid cell */}
          <RevealWrapper
            delay={0.25}
            duration={0.8}
            animateOnView={false}
            initialState={{ opacity: 0, y: 16 }}
            finalState={{ opacity: 1, y: 0 }}
            className="grid w-full"
          >
            {HERO_SLIDES.map((slide, i) => (
              <p
                key={i}
                className={`[grid-area:1/1] text-base md:text-2xl text-white/80 max-w-3xl leading-relaxed mx-auto text-center transition-opacity duration-700 ${
                  i === activeIndex
                    ? "opacity-100"
                    : "opacity-0 pointer-events-none"
                }`}
              >
                {slide.subheading}
              </p>
            ))}
          </RevealWrapper>
        </div>

        {/* Search bar */}
        <RevealWrapper delay={0.4} className="w-full max-w-4xl mt-12">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="relative flex flex-col sm:flex-row items-stretch sm:items-center rounded-2xl overflow-visible
                    bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl
                    ring-1 ring-white/10"
          >
            {/* What */}
            <div
              ref={whatRef}
              className={`relative flex-1 border-b sm:border-b-0 sm:border-r border-white/15 ${whatOpen ? "z-60" : "z-10"}`}
            >
              <button
                type="button"
                onClick={() => {
                  setWhatOpen((o) => !o);
                  setWhereOpen(false);
                }}
                className="flex items-center gap-3 px-5 py-4 w-full text-left"
              >
                <LayoutGrid className="size-5 text-white/70 shrink-0" />
                <div className="flex flex-col flex-1 text-left min-w-0">
                  <span className="text-sm font-semibold text-white leading-none truncate">
                    {selectedType
                      ? eventTypes.options.find((o) => o.value === selectedType)
                          ?.label
                      : "what"}
                  </span>
                  <span className="text-xs text-white/60 mt-0.5">
                    Event Type
                  </span>
                </div>
                <ChevronDown
                  className={`size-4 text-white/60 shrink-0 transition-transform ${whatOpen ? "rotate-180" : ""}`}
                />
              </button>
              {whatOpen && (
                <ul className="absolute top-full left-0 z-50 mt-1 w-full min-w-[220px] rounded-xl bg-[#1a1a2e]/95 backdrop-blur border border-white/15 shadow-2xl overflow-hidden">
                  {eventTypes.options.map((opt) => (
                    <li key={opt.value}>
                      <button
                        type="button"
                        onClick={() => {
                          setValue("eventType", opt.value);
                          setWhatOpen(false);
                        }}
                        className={`w-full text-left px-4 py-3 text-sm transition-colors hover:bg-white/10 ${selectedType === opt.value ? "text-[#f5a623] font-medium" : "text-white/80"}`}
                      >
                        {opt.label}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Where */}
            <div
              ref={whereRef}
              className={`relative flex-1 border-b sm:border-b-0 sm:border-r border-white/15 ${whereOpen ? "z-60" : "z-10"}`}
            >
              <button
                type="button"
                onClick={() => {
                  setWhereOpen((o) => !o);
                  setWhatOpen(false);
                }}
                className="flex items-center gap-3 px-5 py-4 w-full text-left"
              >
                <MapPin className="size-5 text-white/70 shrink-0" />
                <div className="flex flex-col flex-1 text-left min-w-0">
                  <span className="text-sm font-semibold text-white leading-none truncate">
                    {selectedLocation
                      ? locationOptions.find(
                          (o) => o.value === selectedLocation,
                        )?.label
                      : "where"}
                  </span>
                  <span className="text-xs text-white/60 mt-0.5">Location</span>
                </div>
                <ChevronDown
                  className={`size-4 text-white/60 shrink-0 transition-transform ${whereOpen ? "rotate-180" : ""}`}
                />
              </button>
              {whereOpen && (
                <ul className="absolute top-full left-0 z-50 mt-1 w-full min-w-[260px] rounded-xl bg-[#1a1a2e]/95 backdrop-blur border border-white/15 shadow-2xl overflow-hidden max-h-60 overflow-y-auto">
                  {locationOptions.map((opt) => (
                    <li key={opt.value}>
                      <button
                        type="button"
                        onClick={() => {
                          setValue("location", opt.value);
                          setWhereOpen(false);
                        }}
                        className={`w-full text-left px-4 py-3 text-sm transition-colors hover:bg-white/10 ${selectedLocation === opt.value ? "text-[#f5a623] font-medium" : "text-white/80"}`}
                      >
                        <span className="block">{opt.label}</span>
                        <span className="text-xs text-white/40">
                          {opt.group}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* When */}
            <div className="flex items-center gap-3 px-5 py-4 flex-1 border-b sm:border-b-0 sm:border-r border-white/15">
              <div className="flex flex-col w-full text-left gap-0.5">
                <span className="text-xs text-white/60">When</span>
                <input
                  type="date"
                  {...register("date")}
                  className="bg-transparent text-sm font-semibold text-white outline-none border-none w-full cursor-pointer [color-scheme:dark]"
                />
              </div>
            </div>

            {/* Search button */}
            <div className="p-2 sm:p-1.5">
              <Button
                type="submit"
                size="icon"
                className="bg-[#f5a623]/90 hover:bg-[#e09610] text-white rounded-xl w-10 h-10 shrink-0 shadow-lg"
                aria-label="Search"
              >
                <Search className="size-4" />
              </Button>
            </div>
          </form>
        </RevealWrapper>

        <div className="flex flex-col items-center gap-2 text-sm text-white/75 sm:flex-row">
          <span>Are you an event organiser?</span>
          <Link
            href="/organiser/login"
            prefetch={false}
            className="font-semibold text-[#ffd27a] underline-offset-4 hover:underline"
          >
            Enter the Organiser Portal
          </Link>
        </div>

        {/* ── Dot indicators ── */}
        <div className="flex items-center gap-2 mt-2">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`rounded-full transition-all duration-300 ${
                i === activeIndex
                  ? "w-6 h-2.5 bg-[#f5a623]"
                  : "w-2.5 h-2.5 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
