"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative px-4 sm:px-6 w-full max-w-[80rem] mx-auto flex items-center overflow-x-hidden"
    >
      <div className="w-full flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-6 xl:gap-16 py-12 lg:py-16 xl:py-24">

        {/* ── LEFT: Copy ── */}
        <div className="flex flex-col items-start gap-6 lg:gap-8 xl:gap-10 flex-1 min-w-0">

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
          <h1 className="text-3xl sm:text-4xl lg:text-4xl xl:text-6xl font-semibold leading-[1.1] tracking-tight">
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
          <p className="text-sm lg:text-base text-gray-600 leading-relaxed max-w-lg">
            Accurate tax filing, expert advice, and maximum refunds- all with a team you can trust.
          </p>

          {/* CTA Buttons */}
          <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
            <Link prefetch={false} href="/file-tax">
              <button className="bg-[#2E2060] text-white text-xs font-bold tracking-[0.15em] uppercase px-6 sm:px-7 py-3 sm:py-3.5 rounded-lg flex items-center gap-2 shadow-md hover:bg-[#3d2d80] transition-colors">
                File Your Tax
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 7h10M8 3l4 4-4 4" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </Link>
            <Link prefetch={false} href="/book-expert">
              <button className="border-2 border-[#2E2060] text-[#2E2060] bg-transparent text-xs font-bold tracking-[0.15em] uppercase px-6 sm:px-7 py-3 sm:py-3.5 rounded-lg hover:bg-[#2E2060] hover:text-white transition-colors">
                Get A Callback
              </button>
            </Link>
          </div>
        </div>

        {/* ── RIGHT: Photo + overlapping card ── */}
        {/*
          Outer div: full-width on mobile/tablet, auto on lg+.
          Does NOT use `relative` — positioning anchor lives on the inner wrapper.
        */}
        <div className="w-full lg:w-auto flex justify-center lg:justify-end shrink-0 lg:pl-4 xl:pl-20">

          {/*
            Inner wrapper: sized to the image so all absolute children
            (card, "Call Away" label) stay anchored to the image itself,
            not the full-viewport-width outer div.
          */}
          <div className="relative pb-8">

            {/* Main photo */}
            <Image
              src="/images/hero.png"
              alt="Woman working on tax return"
              width={490}
              height={490}
              className="rounded-2xl object-cover object-top shadow-xl block
                         w-[260px] h-[300px]
                         sm:w-[320px] sm:h-[380px]
                         lg:w-[280px] lg:h-[360px]
                         xl:w-[390px] xl:h-[420px]"
            />

            {/* Floating refund card — Gen Z style */}
            <div
              className="hidden lg:block absolute z-20
                         bottom-3 left-3 w-40
                         lg:bottom-[12%] lg:-left-[30%] lg:w-44
                         xl:bottom-[14%] xl:-left-[32%] xl:w-52"
            >
              {/* Shining border — single comet of light traveling around the edge */}
              <style>{`
                @property --hc-angle {
                  syntax: '<angle>';
                  inherits: false;
                  initial-value: 0deg;
                }
                @keyframes hero-card-shine {
                  to { --hc-angle: 360deg; }
                }
                .hero-card-border {
                  animation: hero-card-shine 3s linear infinite;
                  background: conic-gradient(
                    from var(--hc-angle),
                    rgba(42,38,98,0.5) 0%,
                    rgba(42,38,98,0.5) 60%,
                    rgba(245,166,35,0.8) 72%,
                    #ffffff 79%,
                    rgba(255,255,255,0.9) 81%,
                    rgba(245,166,35,0.8) 88%,
                    rgba(42,38,98,0.5) 94%,
                    rgba(42,38,98,0.5) 100%
                  );
                }
              `}</style>
              <div className="relative rounded-[18px] p-[2.5px]" style={{ isolation: "isolate" }}>
                <div className="hero-card-border absolute inset-0 rounded-[18px]" />

              <div
                className="relative rounded-2xl overflow-hidden p-3.5 lg:p-4 xl:p-5"
                style={{
                  background: "linear-gradient(145deg, #0a0820 0%, #17144a 30%, #2A2662 65%, #1e1b55 100%)",
                  boxShadow: "0 8px 40px rgba(10,8,40,0.7), 0 0 24px rgba(245,166,35,0.08)",
                }}
              >
                {/* Diagonal shine sweep */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: "linear-gradient(115deg, transparent 25%, rgba(255,255,255,0.055) 45%, rgba(255,255,255,0.02) 55%, transparent 75%)",
                    borderRadius: "inherit",
                  }}
                />
                {/* Top-edge highlight */}
                <div
                  className="absolute top-0 left-0 right-0 h-px pointer-events-none"
                  style={{ background: "linear-gradient(90deg, transparent, rgba(245,166,35,0.4) 40%, rgba(255,255,255,0.25) 60%, transparent)" }}
                />
                {/* Amber glow blob top-right */}
                <div
                  className="absolute -top-4 -right-4 w-20 h-20 rounded-full pointer-events-none"
                  style={{ background: "radial-gradient(circle, rgba(245,166,35,0.28) 0%, transparent 70%)", filter: "blur(10px)" }}
                />
                {/* Purple glow blob bottom-left */}
                <div
                  className="absolute -bottom-5 -left-5 w-16 h-16 rounded-full pointer-events-none"
                  style={{ background: "radial-gradient(circle, rgba(94,23,235,0.25) 0%, transparent 70%)", filter: "blur(12px)" }}
                />

                {/* Big stat */}
                <p
                  className="leading-none font-black text-white mb-1"
                  style={{ fontSize: "clamp(26px, 4vw, 36px)", letterSpacing: "-0.04em" }}
                >
                  $350<span style={{ color: "#F5A623" }}>+</span>
                </p>
                <p className="text-[9px] lg:text-[10px] mb-4" style={{ color: "rgba(255,255,255,0.4)" }}>
                  avg. student refund
                </p>

                {/* Divider */}
                <div className="mb-3.5" style={{ height: 1, background: "linear-gradient(90deg, rgba(255,255,255,0.1), transparent)" }} />

                {/* Two clean metrics */}
                <div className="flex items-start gap-3 mb-3.5">
                  <div>
                    <p className="text-white font-bold text-xs leading-none mb-0.5">2 days</p>
                    <p className="text-[8px] lg:text-[9px]" style={{ color: "rgba(255,255,255,0.38)" }}>avg. turnaround</p>
                  </div>
                  <div className="self-stretch w-px" style={{ background: "rgba(255,255,255,0.08)" }} />
                  <div>
                    <p className="text-white font-bold text-xs leading-none mb-0.5">2,400+</p>
                    <p className="text-[8px] lg:text-[9px]" style={{ color: "rgba(255,255,255,0.38)" }}>returns filed</p>
                  </div>
                </div>

                {/* Brand line */}
                <p className="text-[8px] lg:text-[9px]" style={{ color: "rgba(255,255,255,0.25)" }}>
                  powered by{" "}
                  <span className="font-semibold" style={{ color: "#F5A623", opacity: 0.85 }}>AD TAX</span>
                </p>
              </div>
              </div>
            </div>

            {/* "We're Just A Call Away!" — anchored below the image */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex items-center gap-1.5 whitespace-nowrap">
              <svg width="10" height="13" viewBox="0 0 10 13" fill="none">
                <path d="M5 1v8M2 6.5l3 3.5 3-3.5" stroke="#F5A623" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="text-xs font-semibold text-[#F5A623]">
                We&apos;re Just A Call Away!
              </span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default HeroSection;
