"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { LayoutGrid, MapPin, Search, ChevronDown } from "lucide-react";
import { useForm } from "react-hook-form";

import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";
import { Button } from "@workspace/ui/components/button";

export const heroSection = {
  heading: "Bringing People Together, One Event at a AD Events",
  subheading:
    "We specialize in creating memorable and successful events for our clients in AD Events.",
  backgroundImage: "/images/hero-bg.jpg",
} as const;

const eventTypes = {
  label: "Event Type",
  options: [
    { label: "Music", value: "music" },
    { label: "Performing & Visual Arts", value: "performing-visual-arts" },
    { label: "Community/ Cultural", value: "community-cultural" },
    { label: "Business/ Corporate Events", value: "business-corporate-events" },
  ],

}


export type LocationOption = {
  label: string;
  value: string;
  group: string;
};

export const locationOptions: LocationOption[] = [
  // States + Cities
  {
    label: "Sydney, New South Wales",
    value: "sydney-nsw",
    group: "New South Wales (NSW)",
  },
  {
    label: "Melbourne, Victoria",
    value: "melbourne-vic",
    group: "Victoria (VIC)",
  },
  {
    label: "Brisbane, Queensland",
    value: "brisbane-qld",
    group: "Queensland (QLD)",
  },
  {
    label: "Perth, Western Australia",
    value: "perth-wa",
    group: "Western Australia (WA)",
  },
  {
    label: "Adelaide, South Australia",
    value: "adelaide-sa",
    group: "South Australia (SA)",
  },
  {
    label: "Hobart, Tasmania",
    value: "hobart-tas",
    group: "Tasmania (TAS)",
  },

  // Territories
  {
    label: "Canberra, ACT",
    value: "canberra-act",
    group: "Australian Capital Territory (ACT)",
  },
  {
    label: "Darwin, Northern Territory",
    value: "darwin-nt",
    group: "Northern Territory (NT)",
  },
];

export function HeroSection() {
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

  function onSubmit(data: { eventType: string; location: string; date: string }) {
    const params = new URLSearchParams();
    if (data.eventType) params.set("type", data.eventType);
    if (data.location) params.set("location", data.location);
    if (data.date) params.set("date", data.date);
    window.location.href = `/events?${params.toString()}`;
  }

  // Close dropdowns when clicking outside
  React.useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (whatRef.current && !whatRef.current.contains(e.target as Node)) setWhatOpen(false);
      if (whereRef.current && !whereRef.current.contains(e.target as Node)) setWhereOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <section
      id="home"
      className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={heroSection.backgroundImage}
          alt="Hero background"
          fill
          className="object-cover object-center"
          priority
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-[80rem] mx-auto px-6 py-20 flex flex-col items-center gap-8 text-center">

        <div className="flex flex-col items-center gap-4 max-w-5xl">
          <RevealWrapper>
            <h1 className="scroll-m-20 text-4xl md:text-6xl font-serif font-normal text-white leading-tight">
              {heroSection.heading}
            </h1>
          </RevealWrapper>

          <RevealWrapper delay={0.3}>
            <p className="text-base md:text-2xl text-white/80 max-w-3xl leading-relaxed">
              {heroSection.subheading}
            </p>
          </RevealWrapper>
        </div>

        {/* Search bar */}
        <RevealWrapper delay={0.55} className="w-full max-w-4xl mt-16">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="relative flex flex-col sm:flex-row items-stretch sm:items-center rounded-2xl overflow-visible
                    bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl
                    ring-1 ring-white/10"
          >
            {/* What — Event Type dropdown */}
            <div ref={whatRef} className={`relative flex-1 border-b sm:border-b-0 sm:border-r border-white/15 ${whatOpen ? "z-[60]" : "z-10"}`}>
              <button
                type="button"
                onClick={() => { setWhatOpen((o) => !o); setWhereOpen(false); }}
                className="flex items-center gap-3 px-5 py-4 w-full text-left"
              >
                <LayoutGrid className="size-5 text-white/70 shrink-0" />
                <div className="flex flex-col flex-1 text-left min-w-0">
                  <span className="text-sm font-semibold text-white leading-none truncate">
                    {selectedType
                      ? eventTypes.options.find((o) => o.value === selectedType)?.label
                      : "what"}
                  </span>
                  <span className="text-xs text-white/60 mt-0.5">Event Type</span>
                </div>
                <ChevronDown className={`size-4 text-white/60 shrink-0 transition-transform ${whatOpen ? "rotate-180" : ""}`} />
              </button>

              {whatOpen && (
                <ul className="absolute top-full left-0 z-50 mt-1 w-full min-w-[220px] rounded-xl bg-[#1a1a2e]/95 backdrop-blur border border-white/15 shadow-2xl overflow-hidden">
                  {eventTypes.options.map((opt) => (
                    <li key={opt.value}>
                      <button
                        type="button"
                        onClick={() => { setValue("eventType", opt.value); setWhatOpen(false); }}
                        className={`w-full text-left px-4 py-3 text-sm transition-colors hover:bg-white/10 ${selectedType === opt.value ? "text-[#f5a623] font-medium" : "text-white/80"
                          }`}
                      >
                        {opt.label}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Where — Location dropdown */}
            <div ref={whereRef} className={`relative flex-1 border-b sm:border-b-0 sm:border-r border-white/15 ${whereOpen ? "z-[60]" : "z-10"}`}>
              <button
                type="button"
                onClick={() => { setWhereOpen((o) => !o); setWhatOpen(false); }}
                className="flex items-center gap-3 px-5 py-4 w-full text-left"
              >
                <MapPin className="size-5 text-white/70 shrink-0" />
                <div className="flex flex-col flex-1 text-left min-w-0">
                  <span className="text-sm font-semibold text-white leading-none truncate">
                    {selectedLocation
                      ? locationOptions.find((o) => o.value === selectedLocation)?.label
                      : "where"}
                  </span>
                  <span className="text-xs text-white/60 mt-0.5">Location</span>
                </div>
                <ChevronDown className={`size-4 text-white/60 shrink-0 transition-transform ${whereOpen ? "rotate-180" : ""}`} />
              </button>

              {whereOpen && (
                <ul className="absolute top-full left-0 z-50 mt-1 w-full min-w-[260px] rounded-xl bg-[#1a1a2e]/95 backdrop-blur border border-white/15 shadow-2xl overflow-hidden max-h-60 overflow-y-auto">
                  {locationOptions.map((opt) => (
                    <li key={opt.value}>
                      <button
                        type="button"
                        onClick={() => { setValue("location", opt.value); setWhereOpen(false); }}
                        className={`w-full text-left px-4 py-3 text-sm transition-colors hover:bg-white/10 ${selectedLocation === opt.value ? "text-[#f5a623] font-medium" : "text-white/80"
                          }`}
                      >
                        <span className="block">{opt.label}</span>
                        <span className="text-xs text-white/40">{opt.group}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* When — date */}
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

      </div>
    </section>
  );
}