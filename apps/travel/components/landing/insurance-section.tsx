"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { CheckIcon, StarIcon } from "lucide-react";

import { Button } from "@workspace/ui/components/button";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

const features = [
  "Work all over the World",
  "No hidden clauses in the contract",
  "Get insurance policy online",
];

export function InsuranceSection() {
  return (
    <section
      id="health-insurance"
      className="w-full bg-[#FEF5E6] px-6 md:px-16 py-10 md:py-14 border-b border-[#2A2662]/10 overflow-x-hidden"
    >
      <div className="max-w-[80rem] mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-start">

        {/* Left: Content */}
        <div className="flex flex-col gap-3 pt-6 md:pt-16">
          <RevealWrapper>
            <p className="text-xs font-semibold tracking-widest text-[#F7941E] uppercase">
              Travel Insurance
            </p>
          </RevealWrapper>

          <RevealWrapper delay={0.1}>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#2A2662] leading-tight">
              Travelers health insurance for worldwide travel
            </h2>
          </RevealWrapper>

          <RevealWrapper delay={0.2}>
            <p className="text-gray-500 leading-relaxed text-sm md:text-base">
              Comprehensive worldwide travel health insurance, including
              COVID-19 coverage. Available for travelers aged 2 months to 100
              years, eligible for visa applications, accessible to citizens of
              all countries, and conveniently purchasable online.
            </p>
          </RevealWrapper>

          <div className="flex flex-col gap-3">
            {features.map((f, i) => (
              <RevealWrapper key={f} delay={0.3 + i * 0.1}>
                <div className="flex items-center gap-3">
                  <div className="shrink-0 w-5 h-5 rounded-full bg-[#F7941E]/15 flex items-center justify-center">
                    <CheckIcon className="w-3 h-3 text-[#F7941E]" strokeWidth={3} />
                  </div>
                  <p className="text-[#2A2662] font-medium text-sm md:text-base">{f}</p>
                </div>
              </RevealWrapper>
            ))}
          </div>

          <RevealWrapper delay={0.6}>
            <Link
              href="https://ektatraveling.tpx.li/BW3UYVLM"
              target="_blank"
              prefetch={false}
            >
              <Button className="bg-[#F97316] hover:bg-[#ea6c0a] text-white rounded-lg px-8 mt-2">
                Get now online
              </Button>
            </Link>
          </RevealWrapper>
        </div>

        {/* Right: absolutely-positioned elements matching Figma pixel coords */}
        <RevealWrapper delay={0.15} className="order-first md:order-last w-full">
          <div className="relative w-full max-w-[531px] mx-auto" style={{ aspectRatio: "440/531" }}>

            {/* Dot grid — top-right corner */}
            <div
              className="absolute -top-2 -right-2 w-[20%] aspect-square pointer-events-none z-0"
              style={{
                backgroundImage: "radial-gradient(circle, #F7941E 1.5px, transparent 1.5px)",
                backgroundSize: "12px 12px",
                opacity: 0.5,
              }}
            />

            {/* Beach image — pushed right to overlap dot grid */}
            <div className="absolute overflow-hidden z-10" style={{ left: "15%", top: "6%", right: 0, bottom: "45%", borderRadius: 16 }}>
              <Image src="/images/insurance1.png" alt="Travel health insurance" fill className="object-cover object-center" />
            </div>

            {/* Testimonial card — side by side with juice image */}
            <div className="absolute flex flex-col items-start justify-start bg-white z-20 px-3 py-3 md:px-4 md:py-4 shadow-sm left-0 top-[45%] w-[55%] bottom-[22%] md:bottom-[30%]" style={{ borderRadius: 16 }}>
              {/* User info with avatar */}
              <div className="flex items-center gap-3 mb-3 w-full">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-[#F7941E]/20 overflow-hidden shrink-0">
                  <Image src="/images/dest-nepal.jpg" alt="Sophia Moore" width={40} height={40} className="object-cover w-full h-full" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs md:text-sm font-semibold text-[#2A2662] leading-tight">Sophia Moore</p>
                  <p className="text-xs text-gray-400 leading-tight mt-0.5">New York</p>
                </div>
              </div>
              
              {/* Testimonial text */}
              <p className="text-xs md:text-sm text-gray-600 leading-relaxed mb-3 font-normal">
                Exceptional service, incredible experiences.
              </p>
              
              {/* Star rating */}
              <div className="flex gap-0.5 md:gap-1">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} className="w-3 h-3 md:w-4 md:h-4 fill-[#F7941E] text-[#F7941E]" />
                ))}
              </div>
            </div>

            {/* Juice image — side by side with testimonial */}
            <div className="absolute overflow-hidden z-20" style={{ left: "59%", top: "45%", width: "41%", bottom: "20%", borderRadius: 16 }}>
              <Image src="/images/insurance2.png" alt="Travel experience" fill className="object-cover object-center" />
            </div>

          </div>
        </RevealWrapper>

      </div>
    </section>
  );
}
