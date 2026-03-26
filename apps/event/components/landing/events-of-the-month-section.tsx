"use client";

import React, { useState, useCallback } from "react";
import Image from "next/image";
import { CalendarDays, MapPin, ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@workspace/ui/components/button";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

import { eventsOfTheMonth } from "@/constants/events-section";
import Link from "next/link";

export function EventsOfTheMonthSection() {
  const [current, setCurrent] = useState(0);
  const [activeThumb, setActiveThumb] = useState(0);

  const event = eventsOfTheMonth[current];
  const total = eventsOfTheMonth.length;

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + total) % total);
    setActiveThumb(0);
  }, [total]);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % total);
    setActiveThumb(0);
  }, [total]);

  return (
    <section
      id="events-of-the-month"
      className="relative w-full max-w-[80rem] mx-auto"
    >
      <div className="w-full  py-12">
        {/* Section title */}
        <RevealWrapper>
          <h2 className="text-center text-2xl md:text-3xl font-semibold text-white mb-8 tracking-wide">
            Events &nbsp; Of The Month
          </h2>
        </RevealWrapper>

        {/* Card */}
        <div className="rounded-sm p-6 md:p-0 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* ── Left: event info ── */}
          <div className="flex flex-col gap-4">
            <h3 className="text-white font-semibold text-lg leading-snug">
              {event?.title}
            </h3>
            <p className="text-white/60 text-sm">{event?.presenter}</p>
            <p className="text-white/80 text-sm leading-relaxed">
              {event?.description}
            </p>

            <p className="text-[#f5a623] font-bold text-xl">{event?.price}</p>

            {/* Date + Time/Location */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-white/80">
              <div className="flex items-center gap-2">
                <CalendarDays className="size-4 text-white/50 shrink-0" />
                <span>{event?.date}</span>
              </div>
              <div className="flex flex-col gap-1">
                <p>
                  <span className="font-semibold text-white">Time: </span>
                  {event?.time}
                </p>
                <p>
                  <span className="font-semibold text-white">Location: </span>
                  {event?.location}
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mt-2 flex-wrap">
              <Link
                prefetch={false}
                href={`/search`}
              >
                <Button
                  className="bg-[#f5a623] hover:bg-[#e09610] text-white rounded-none text-xs uppercase tracking-widest px-6">
                  Explore More
                </Button>
              </Link>

              <Button
                variant="outline"
                className="border-[#f5a623] text-[#f5a623] hover:bg-[#f5a623]/10 rounded-none text-xs uppercase tracking-widest px-6 bg-transparent"
              >
                Event Review
              </Button>
            </div>
          </div>

          {/* ── Right: gallery ── */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-white font-semibold text-sm">Gallery</span>
              <div className="flex gap-2">
                <button
                  onClick={prev}
                  className="border border-white/30 text-white rounded-sm p-1.5 hover:bg-white/10 transition-colors"
                  aria-label="Previous event"
                >
                  <ChevronLeft className="size-4" />
                </button>
                <button
                  onClick={next}
                  className="border border-white/30 text-white rounded-sm p-1.5 hover:bg-white/10 transition-colors"
                  aria-label="Next event"
                >
                  <ChevronRight className="size-4" />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-white/80">
                  {current + 1} of {total}
                </p>
              </div>
              {/* Dot indicators */}
              <div className="flex gap-1.5">
                {eventsOfTheMonth.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => { setCurrent(i); setActiveThumb(0); }}
                    className={`h-1.5 rounded-full transition-all duration-300 ${i === current
                      ? "w-6 bg-[#f5a623]"
                      : "w-1.5 bg-white/30"
                      }`}
                    aria-label={`Go to event ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Main gallery image */}
            <div className="w-full aspect-video rounded-sm overflow-hidden">
              <Image
                src={event?.gallery[activeThumb] as string}
                alt={`${event?.title} gallery`}
                width={600}
                height={340}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-2">
              {event?.gallery.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveThumb(i)}
                  className={`overflow-hidden rounded-sm border-2 transition-all ${i === activeThumb
                    ? "border-[#f5a623]"
                    : "border-transparent"
                    }`}
                >
                  <Image
                    src={img}
                    alt={`Thumbnail ${i + 1}`}
                    width={120}
                    height={80}
                    className="w-full h-16 object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}