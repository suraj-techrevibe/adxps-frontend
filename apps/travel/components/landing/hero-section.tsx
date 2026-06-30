"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { cn } from "@workspace/ui/lib/utils";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";
import { FlightBookingStarterForm } from "@/components/landing/flight-booking-starter-form";

const popularDestinations = [
  { name: "Nepal", image: "/images/dest-nepal.jpg", href: "/#packages" },
  { name: "India", image: "/images/dest-india.jpg", href: "/#packages" },
  { name: "Bali", image: "/images/dest-bali.jpg", href: "/#packages" },
];

export function HeroSection() {
  const [activeTab, setActiveTab] = useState<"tours" | "tickets">("tours");

  return (
    <section id="home" className="w-full bg-[#FEF5E6] overflow-hidden lg:h-[calc(100dvh-72px)] xl:h-full">
      <div className="relative overflow-hidden h-full max-h-[inherit]">

        {/* Centered image stage — constrains beach/weave/plane to max-w so they don't bleed on wide screens */}
        <div className="absolute inset-0 max-w-[80rem] mx-auto hidden lg:block pointer-events-none">
          {/* Layer 1: Beach image — right half */}
          <RevealWrapper
            initialState={{ opacity: 0, y: 0 }}
            finalState={{ opacity: 1, y: 0 }}
            className="absolute top-0 right-0 bottom-0 left-1/2 overflow-hidden z-0"
          >
            <Image
              src="/images/hero-beach.jpg"
              alt="Tropical beach destination"
              fill
              className="object-cover object-center"
              priority
            />
          </RevealWrapper>

          {/* Layer 2: Weave overlay */}
          <RevealWrapper
            initialState={{ opacity: 0, y: 0 }}
            finalState={{ opacity: 1, y: 0 }}
            className="absolute top-14 bottom-0 -left-[8%] w-[71%] z-10"
          >
            <Image
              src="/images/weave.png"
              alt=""
              fill
              className="object-cover object-center"
              aria-hidden="true"
            />
          </RevealWrapper>

          {/* Layer 3: Airplane — right half, above weave */}
          <RevealWrapper delay={0.1} initialState={{ opacity: 0, y: 0 }} finalState={{ opacity: 1, y: 0 }} className="absolute top-0 right-0 bottom-0 left-1/2 z-20">
            <Image
              src="/images/hero-plane.png"
              alt="Travel airplane"
              width={600}
              height={300}
              className="absolute inset-0 m-auto w-[90%] h-auto max-h-[70vh] object-contain drop-shadow-2xl"
              priority
            />
          </RevealWrapper>
        </div>

        {/* Layer 4: Content — above everything */}
        <div className="relative z-30 max-w-[80rem] mx-auto h-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
            {/* Left column */}
            <div className="flex flex-col justify-center gap-4 px-6 md:px-12 py-12 lg:py-10 overflow-hidden">
              <RevealWrapper>
                <p className="text-xs text-[#2A2662]/50 font-medium tracking-wide">
                  Unleash The Adventure
                </p>
              </RevealWrapper>

              <RevealWrapper delay={0.15}>
                <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight text-[#2A2662]">
                  Unlock deals, Explore
                  <br />
                  more, Spend less.
                </h1>
              </RevealWrapper>

              {/* Tours / Tickets tabs */}
              <RevealWrapper delay={0.25} className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab("tours")}
                  className={cn(
                    "px-5 py-1.5 rounded-full text-sm font-semibold transition-all",
                    activeTab === "tours"
                      ? "bg-[#F97316] text-white"
                      : "border border-gray-300 text-gray-500 hover:border-[#F97316] hover:text-[#F97316]"
                  )}
                >
                  Tours
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("tickets")}
                  className={cn(
                    "px-5 py-1.5 rounded-full text-sm font-semibold transition-all",
                    activeTab === "tickets"
                      ? "bg-[#F97316] text-white"
                      : "border border-gray-300 text-gray-500 hover:border-[#F97316] hover:text-[#F97316]"
                  )}
                >
                  Tickets
                </button>
              </RevealWrapper>

              {/* Booking form */}

              <RevealWrapper delay={0.35}>
                <FlightBookingStarterForm />
              </RevealWrapper>

              {/* Popular destinations */}
              <RevealWrapper delay={0.45} className="pb-8 lg:pb-16">
                <p className="text-sm font-semibold text-[#2A2662] mb-3">
                  Popular destinations
                </p>
                <div className="flex gap-3 overflow-x-auto hide-scrollbar">
                  {popularDestinations.map((dest) => (
                    <Link
                      key={dest.name}
                      prefetch={false}
                      href={dest.href}
                      className="relative flex-shrink-0 w-44 h-24 rounded-xl overflow-hidden group"
                    >
                      <Image
                        src={dest.image}
                        alt={dest.name}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      <span className="absolute bottom-2 left-3 text-white text-sm font-semibold">
                        {dest.name}
                      </span>
                    </Link>
                  ))}
                </div>
              </RevealWrapper>
            </div>

            {/* Right spacer — determines row height */}
            <div className="hidden lg:block" />
          </div>
        </div>

      </div>
    </section>
  );
}
