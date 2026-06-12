"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative px-6 w-full max-w-[80rem] mx-auto overflow-hidden min-h-[calc(100vh-72px)] flex items-center"
    >
      {/* Main content row */}
      <div className="w-full  flex flex-col lg:flex-row items-center justify-between gap-24 py-16">

        {/* ── LEFT: Copy ── */}
        <div className="flex flex-col items-start gap-9 max-w-[680px] shrink-0">

          {/* Fiscal year badge row */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="bg-[#2E2060] text-white text-[10px] font-bold tracking-[0.15em] uppercase px-4 py-2 rounded-md">
              Start of Fiscal Year
            </span>
            <span className="bg-[#F5A623] text-white text-[10px] font-bold tracking-wider px-4 py-2 rounded-md flex items-center gap-1.5">
              2025 - 2026
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <rect x="1" y="2" width="10" height="9" rx="1.5" stroke="white" strokeWidth="1.2" />
                <line x1="4" y1="1" x2="4" y2="3.5" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="8" y1="1" x2="8" y2="3.5" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="1" y1="5" x2="11" y2="5" stroke="white" strokeWidth="1" />
              </svg>
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl xl:text-6xl font-semibold leading-[1.1] tracking-tight">
            <span className="text-[#2E2060]">
              Maximize{" "}
              <span className="underline underline-offset-4 decoration-[#2E2060]">
                Your Refund.
              </span>
            </span>
            <br />
            <span className="text-[#F5A623]">Minimize Your Stress.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base text-gray-600 leading-relaxed">
            Accurate tax filing, expert advice, and maximum refunds- all with a team you can trust.
          </p>

          {/* CTA Buttons */}
          <div className="flex items-center gap-4 flex-wrap">
            <Link prefetch={false} href="/file-tax">
              <button className="bg-[#2E2060] text-white text-xs font-bold tracking-[0.15em] uppercase px-7 py-3.5 rounded-lg flex items-center gap-2 shadow-md hover:bg-[#3d2d80] transition-colors">
                File Your Tax
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 7h10M8 3l4 4-4 4" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </Link>
            <Link prefetch={false} href="/book-expert">
              <button className="border-2 border-[#2E2060] text-[#2E2060] bg-transparent text-xs font-bold tracking-[0.15em] uppercase px-7 py-3.5 rounded-lg hover:bg-[#2E2060] hover:text-white transition-colors">
                Get A Callback
              </button>
            </Link>
          </div>
        </div>

        {/* ── RIGHT: Photo + overlapping card ── */}
        <div className="relative w-full lg:w-auto flex justify-center lg:justify-end mt-4 lg:mt-0 pb-12 lg:pb-0 lg:pl-36">

          {/* Main photo */}
          <Image
            src="/images/hero.png"
            alt="Woman working on tax return"
            width={490}
            height={490}
            className="rounded-2xl object-cover object-top shadow-xl
                       w-full max-w-[320px] h-[380px]
                       sm:max-w-[370px] sm:h-[440px]
                       xl:w-[390px] xl:h-[420px]"
          />

          {/* Floating fiscal year card — hidden on small, shown md+ */}
          <div
            className="hidden md:block absolute bottom-6 -left-4 lg:-left-32 z-20 w-48 lg:w-56"
            style={{ filter: "drop-shadow(4px 5px 4px rgba(255,255,255,0.5))" }}
          >
            <div
              className="rounded-2xl p-4 lg:p-5 text-white"
              style={{
                background: "#2A2662",
                border: "3px solid #FFFFFF",
                boxShadow: "4px 5px 4px 0px #FFFFFF80",
                height: 200,
              }}
            >
              <div className="flex items-center gap-2 mb-3">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M8 1L2 8h5l-1 5 7-8H8l1-4z" fill="#F5A623" fillOpacity="0.95" />
                </svg>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <rect x="1" y="2.5" width="12" height="10" rx="2" stroke="#F5A623" strokeWidth="1.3" />
                  <line x1="4.5" y1="1" x2="4.5" y2="4" stroke="#F5A623" strokeWidth="1.3" strokeLinecap="round" />
                  <line x1="9.5" y1="1" x2="9.5" y2="4" stroke="#F5A623" strokeWidth="1.3" strokeLinecap="round" />
                  <line x1="1" y1="6" x2="13" y2="6" stroke="#F5A623" strokeWidth="1" />
                </svg>
                <span className="text-[9px] font-bold tracking-[0.2em] text-[#F5A623] uppercase">
                  Fiscal Year
                </span>
              </div>
              <p className="text-2xl font-extrabold text-white mb-3 leading-none">
                2025 - 2026
              </p>
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-[#F5A623] text-white text-[9px] font-bold px-2.5 py-0.5 rounded-full whitespace-nowrap">
                  +$50
                </span>
              </div>
              <p className="text-[10px] text-white/70 leading-snug mb-1">
                TAX/ABN return for students
              </p>
              <p className="text-[10px] text-white/60 leading-relaxed">
                Gives you right value always:{" "}
                <span className="text-[#F5A623] font-bold">AD TAX</span>
              </p>
            </div>
          </div>

          {/* "We're Just A Call Away!" */}
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-1.5 whitespace-nowrap">
            <svg width="10" height="13" viewBox="0 0 10 13" fill="none">
              <path d="M5 1v8M2 6.5l3 3.5 3-3.5" stroke="#F5A623" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-xs font-semibold text-[#F5A623]">
              We&apos;re Just A Call Away!
            </span>
          </div>

        </div>
      </div>

      {/* Bottom spacer for "Call Away" label */}
      <div className="h-6" />
    </section >
  );
}

export default HeroSection;