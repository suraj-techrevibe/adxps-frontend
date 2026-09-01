"use client";

import Image from "next/image";
import Link from "next/link";
import { Box } from "lucide-react";

import { refusalTimeline } from "@/constants/visa-refusal";

interface VisaRefusedHeroProps {
  backgroundImageSrc?: string;
}

export default function VisaRefusedHero({
  backgroundImageSrc = "/visa-refused-hero-bg.jpg",
}: VisaRefusedHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-[#0a0a12] py-20 md:py-28 lg:py-32">
      {/* ---------- Background layers ---------- */}
      <div className="pointer-events-none absolute inset-0 -z-20">
        <Image
          src={backgroundImageSrc}
          alt=""
          fill
          priority
          className="object-cover opacity-25 mix-blend-luminosity"
        />
      </div>
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(120% 90% at 15% 0%, rgba(76,58,163,0.55) 0%, rgba(20,16,46,0.85) 45%, #08070d 78%), linear-gradient(180deg, #05050a 0%, rgba(43,33,92,0.55) 42%, rgba(20,15,41,0.9) 78%, #030307 100%)",
        }}
      />
      <svg
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 w-full text-[#FEF3DF]"
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        fill="currentColor"
      >
        <path d="M0,120 C240,200 420,40 720,90 C1020,140 1200,20 1440,80 L1440,200 L0,200 Z" />
      </svg>

      {/* ---------- Content ---------- */}
      <div className="relative mx-auto grid max-w-[80rem] grid-cols-1 gap-14 px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        {/* Left column */}
        <div className="flex flex-col justify-center">
          <h1 className="max-w-2xl text-[42px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-[52px] lg:text-[56px]">
            Your Visa Was Refused.
            <br />
            <span className="text-[#f0954a]">It&apos;s Not Over.</span>
          </h1>

          <p className="mt-7 max-w-[620px] text-[17px] leading-[1.7] text-[#b4b2c4] lg:text-[18px]">
            If a visa application has been refused, or a visa has been
            cancelled, you may be able to apply for a merits review at the
            Administrative Review Tribunal (ART) — Australia&apos;s tribunal
            for reviewing migration decisions, which replaced the former AAT.
            Strict time limits apply, so speed matters.
          </p>

          {/* Two callout cards */}
          <div className="relative mt-10 flex flex-col gap-3 sm:flex-row sm:items-stretch sm:gap-0">
            <div className="relative flex flex-1 items-start gap-3 rounded-2xl border border-[#7c6ff2]/60 bg-[#161328]/60 px-5 py-5 backdrop-blur-sm">
              <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#a78bfa] to-[#7c3aed] shadow-[0_0_18px_rgba(124,58,237,0.45)]">
                <Box className="h-5 w-5 text-white" strokeWidth={2} />
              </div>
              <div>
                <p className="text-[17px] leading-tight text-white">
                  <span className="font-bold">Initial Consultation</span>
                  <br />
                  <span className="font-semibold">Fee </span>
                  <span className="text-[22px] font-extrabold text-[#f0954a]">
                    $150 Only
                  </span>
                </p>
                <p className="mt-2 text-[13px] leading-snug text-[#9c9ab0]">
                  then it will be deduct on
                  <br />
                  actual service fee later on
                </p>
              </div>
              <span className="absolute right-[-6px] top-1/2 hidden h-3 w-3 -translate-y-1/2 rounded-full bg-[#8b7cf6] shadow-[0_0_10px_rgba(139,124,246,0.9)] sm:block" />
            </div>

            <div className="relative flex flex-1 items-start gap-3 rounded-2xl border border-[#7c6ff2]/60 bg-[#161328]/60 px-5 py-5 backdrop-blur-sm sm:ml-3">
              <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#a78bfa] to-[#7c3aed] shadow-[0_0_18px_rgba(124,58,237,0.45)]">
                <Box className="h-5 w-5 text-white" strokeWidth={2} />
              </div>
              <div>
                <p className="text-[17px] font-bold leading-tight text-white">
                  Time Limits Apply
                </p>
                <p className="mt-2 border-t border-white/15 pt-2 text-[13px] leading-snug text-[#9c9ab0]">
                  contact us immediately
                </p>
              </div>
              <span className="absolute left-[-6px] top-1/2 hidden h-3 w-3 -translate-y-1/2 rounded-full bg-[#f0954a] shadow-[0_0_10px_rgba(240,149,74,0.9)] sm:block" />
            </div>
          </div>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="#"
              className="inline-flex items-center justify-center rounded-full bg-[#ee8a26] px-7 py-4 text-[15px] font-bold text-white shadow-md transition-transform hover:scale-[1.02]"
            >
              Emergency Review - Act Now
            </Link>
            <Link
              href="#"
              className="inline-flex items-center justify-center rounded-full border border-[#ee8a26]/70 px-7 py-4 text-[15px] font-bold text-[#ee8a26] transition-colors hover:bg-[#ee8a26]/10"
            >
              Call Us Now
            </Link>
          </div>
        </div>

        {/* Right column — refusal timeline panel */}
        <div className="relative overflow-hidden rounded-[28px] border border-[#3a3568]/60 bg-[#12102a]/70 p-9 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md lg:p-11">
          <span className="absolute inset-x-0 top-0 h-[3px] bg-[linear-gradient(90deg,#f0954a_0%,#8b6fe8_35%,#7c5fe0_55%,#f0954a_100%)]" />

          <h2 className="text-[22px] font-extrabold text-[#f0954a]">
            What Happens After Refusal?
          </h2>
          <p className="mt-1 text-[15px] text-[#c9c7db]">
            Your timeline after a visa refusal decision
          </p>

          <ul className="mt-6 flex flex-col gap-4">
            {refusalTimeline.map((item) => (
              <li
                key={item.id}
                className="flex items-start gap-4 rounded-2xl border border-white/10 px-5 py-4"
              >
                <span className="mt-0.5 text-2xl leading-none">
                  {item.icon}
                </span>
                <div>
                  <p
                    className={
                      item.color === "pink"
                        ? "text-[17px] font-bold text-[#e0567a]"
                        : "text-[17px] font-bold text-[#f0954a]"
                    }
                  >
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[15px] leading-relaxed text-[#a5a3ba]">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
