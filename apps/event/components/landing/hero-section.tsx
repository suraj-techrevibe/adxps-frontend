"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  LayoutGrid,
  MapPin,
  Search,
} from "lucide-react";
import { useForm } from "react-hook-form";

import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";
import { Button } from "@workspace/ui/components/button";

const HERO_SLIDES = [
  {
    heading: "Embrace the Experience.",
    subheading:
      "Step into moments of music, devotion, and togetherness that create a deeper connection beyond the ordinary.",
    backgroundImage: "https://images.unsplash.com/photo-1582806664687-a4ba81073056?q=80&w=2070",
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

const SLIDE_INTERVAL_MS = 5000;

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
  { label: "Sydney, New South Wales", value: "sydney-nsw", location: "Sydney", group: "New South Wales (NSW)" },
  { label: "Melbourne, Victoria", value: "melbourne-vic", location: "Melbourne", group: "Victoria (VIC)" },
  { label: "Brisbane, Queensland", value: "brisbane-qld", location: "Brisbane", group: "Queensland (QLD)" },
  { label: "Perth, Western Australia", value: "perth-wa", location: "Perth", group: "Western Australia (WA)" },
  { label: "Adelaide, South Australia", value: "adelaide-sa", location: "Adelaide", group: "South Australia (SA)" },
  { label: "Hobart, Tasmania", value: "hobart-tas", location: "Hobart", group: "Tasmania (TAS)" },
  { label: "Canberra, ACT", value: "canberra-act", location: "Canberra", group: "Australian Capital Territory (ACT)" },
  { label: "Darwin, Northern Territory", value: "darwin-nt", location: "Darwin", group: "Northern Territory (NT)" },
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

  const nextSlide = HERO_SLIDES[(activeIndex + 1) % HERO_SLIDES.length] ?? HERO_SLIDES[0];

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
      if (whatRef.current && !whatRef.current.contains(e.target as Node)) setWhatOpen(false);
      if (whereRef.current && !whereRef.current.contains(e.target as Node)) setWhereOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function onSubmit(data: { eventType: string; location: string; date: string }) {
    const params = new URLSearchParams();
    if (data.eventType) params.set("category", data.eventType);
    if (data.location) {
      const locationCity = locationOptions.find((o) => o.value === data.location)?.location;
      if (locationCity) params.set("location", locationCity);
    }
    if (data.date) params.set("dateFrom", data.date);
    router.push(`/search?${params.toString()}`);
  }

  return (
    <section id="home" className="relative w-full overflow-x-clip">
      <div className="mx-auto w-full max-w-[80rem] px-6 pb-10 pt-10 lg:pt-16">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.2fr]">
          {/* ── Left: copy ── */}
          <div className="flex flex-col gap-6">
            <RevealWrapper>
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-foreground/70">
                Live Events / Culture / Community
              </p>
            </RevealWrapper>

            <RevealWrapper delay={0.1}>
              <h1 className="font-serif text-5xl font-medium leading-[1.05] tracking-tight text-foreground md:text-6xl lg:text-7xl">
                Extraordinary Events.
                <span className="block italic text-primary">Real People.</span>
              </h1>
            </RevealWrapper>

            <RevealWrapper delay={0.2}>
              <p className="max-w-md text-base leading-relaxed text-muted-foreground">
                From unforgettable concerts and cultural festivals to community
                gatherings and corporate events — AD Events brings people
                together through experiences that matter.
              </p>
            </RevealWrapper>

            <RevealWrapper delay={0.3}>
              <Button
                onClick={() => router.push("/events")}
                className="h-12 w-fit rounded-full px-7 text-sm font-medium"
              >
                Explore Upcoming Events
                <ArrowRight className="size-4" />
              </Button>
            </RevealWrapper>
          </div>

          {/* ── Right: image collage ── */}
          <RevealWrapper delay={0.2} className="relative">
            <div className="relative mx-auto w-full max-w-[660px] pb-10 pr-4 sm:pr-10">
              <div className="relative aspect-[4/3] rotate-[1.5deg] overflow-hidden rounded-2xl border-[6px] border-white shadow-[0_20px_60px_rgba(20,22,43,0.18)]">
                {HERO_SLIDES.map((slide, i) => (
                  <Image
                    key={i}
                    src={slide.backgroundImage}
                    alt={slide.heading}
                    fill
                    unoptimized
                    priority={i === 0}
                    className={`object-cover transition-opacity duration-1000 ${
                      i === activeIndex ? "opacity-100" : "opacity-0"
                    }`}
                  />
                ))}
              </div>

              <span className="pointer-events-none absolute -top-7 right-0 hidden -rotate-12 font-[family-name:var(--font-script)] text-3xl leading-none text-primary sm:block">
                Good Vibes Only
              </span>

              {/* Floating mini card */}
              <div className="absolute bottom-0 right-0 w-40 -rotate-3 rounded-xl bg-white p-2 shadow-[0_12px_32px_rgba(20,22,43,0.18)] sm:w-52">
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                  <Image
                    src={nextSlide.backgroundImage}
                    alt={nextSlide.heading}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>
                <p className="mt-2 truncate px-1 text-xs font-semibold text-foreground">
                  {nextSlide.heading}
                </p>
              </div>

              {/* Slide dots */}
              <div className="absolute bottom-3 left-2 flex items-center gap-2">
                {HERO_SLIDES.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    aria-label={`Go to slide ${i + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === activeIndex ? "w-6 bg-primary" : "w-2 bg-foreground/20 hover:bg-foreground/40"
                    }`}
                  />
                ))}
              </div>
            </div>
          </RevealWrapper>
        </div>

        {/* ── Search bar ── */}
        <RevealWrapper delay={0.35} className="mt-8 w-full">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mx-auto flex max-w-4xl flex-col gap-1 rounded-2xl border border-border bg-white p-2 shadow-[0_10px_40px_rgba(20,22,43,0.08)] sm:flex-row sm:items-center sm:rounded-full"
          >
            {/* What */}
            <div ref={whatRef} className={`relative flex-1 ${whatOpen ? "z-50" : "z-10"}`}>
              <button
                type="button"
                onClick={() => { setWhatOpen((o) => !o); setWhereOpen(false); }}
                className="flex w-full items-center gap-3 rounded-full px-5 py-3 text-left transition-colors hover:bg-muted"
              >
                <LayoutGrid className="size-4 shrink-0 text-foreground/60" />
                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="text-[11px] text-muted-foreground">Event Type</span>
                  <span className="truncate text-sm font-semibold text-foreground">
                    {selectedType
                      ? eventTypes.options.find((o) => o.value === selectedType)?.label
                      : "Any type"}
                  </span>
                </div>
                <ChevronDown className={`size-4 shrink-0 text-muted-foreground transition-transform ${whatOpen ? "rotate-180" : ""}`} />
              </button>
              {whatOpen && (
                <ul className="absolute left-0 top-full z-50 mt-2 w-full min-w-[220px] overflow-hidden rounded-xl border border-border bg-white shadow-xl">
                  {eventTypes.options.map((opt) => (
                    <li key={opt.value}>
                      <button
                        type="button"
                        onClick={() => { setValue("eventType", opt.value); setWhatOpen(false); }}
                        className={`w-full px-4 py-3 text-left text-sm transition-colors hover:bg-muted ${
                          selectedType === opt.value ? "font-medium text-primary" : "text-foreground/80"
                        }`}
                      >
                        {opt.label}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="hidden h-8 w-px bg-border sm:block" />

            {/* Where */}
            <div ref={whereRef} className={`relative flex-1 ${whereOpen ? "z-50" : "z-10"}`}>
              <button
                type="button"
                onClick={() => { setWhereOpen((o) => !o); setWhatOpen(false); }}
                className="flex w-full items-center gap-3 rounded-full px-5 py-3 text-left transition-colors hover:bg-muted"
              >
                <MapPin className="size-4 shrink-0 text-foreground/60" />
                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="text-[11px] text-muted-foreground">Location</span>
                  <span className="truncate text-sm font-semibold text-foreground">
                    {selectedLocation
                      ? locationOptions.find((o) => o.value === selectedLocation)?.label
                      : "Anywhere"}
                  </span>
                </div>
                <ChevronDown className={`size-4 shrink-0 text-muted-foreground transition-transform ${whereOpen ? "rotate-180" : ""}`} />
              </button>
              {whereOpen && (
                <ul className="absolute left-0 top-full z-50 mt-2 max-h-60 w-full min-w-[260px] overflow-y-auto overflow-hidden rounded-xl border border-border bg-white shadow-xl">
                  {locationOptions.map((opt) => (
                    <li key={opt.value}>
                      <button
                        type="button"
                        onClick={() => { setValue("location", opt.value); setWhereOpen(false); }}
                        className={`w-full px-4 py-3 text-left text-sm transition-colors hover:bg-muted ${
                          selectedLocation === opt.value ? "font-medium text-primary" : "text-foreground/80"
                        }`}
                      >
                        <span className="block">{opt.label}</span>
                        <span className="text-xs text-muted-foreground">{opt.group}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="hidden h-8 w-px bg-border sm:block" />

            {/* When */}
            <div className="flex flex-1 items-center gap-3 px-5 py-3">
              <CalendarDays className="size-4 shrink-0 text-foreground/60" />
              <div className="flex w-full flex-col">
                <span className="text-[11px] text-muted-foreground">Date</span>
                <input
                  type="date"
                  {...register("date")}
                  className="w-full cursor-pointer border-none bg-transparent text-sm font-semibold text-foreground outline-none"
                />
              </div>
            </div>

            <Button type="submit" className="h-12 rounded-full px-7 text-sm font-medium" aria-label="Search">
              <Search className="size-4" />
              Search
            </Button>
          </form>
        </RevealWrapper>
      </div>
    </section>
  );
}