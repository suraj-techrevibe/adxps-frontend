"use client";

import Image from "next/image";
import { Box } from "lucide-react";

import { rplBenefits } from "@/constants/rpl";

interface RplAssessmentHeroProps {
  backgroundImageSrc?: string;
}

export default function RplAssessmentHero({
  backgroundImageSrc = "/rpl-hero-bg.jpg",
}: RplAssessmentHeroProps) {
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
      {/* bottom wave mask */}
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
          <h1 className="max-w-xl text-[42px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-[52px] lg:text-[56px]">
            RPL Assessment
          </h1>

          <p className="mt-7 max-w-[600px] text-[17px] leading-[1.7] text-[#b4b2c4] lg:text-[18px]">
            Recognition of Prior Learning (RPL) is an assessment pathway to a
            nationally recognised qualification issued by a Registered
            Training Organisation (RTO) — based on the skills and knowledge
            you already have from work experience and prior training, rather
            than classroom study.
          </p>

          {/* Consultation fee card */}
          <div className="relative mt-10 w-full max-w-[400px]">
            <div className="flex items-start gap-4 rounded-2xl border border-[#7c6ff2]/60 bg-[#161328]/60 px-6 py-5 backdrop-blur-sm">
              <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#a78bfa] to-[#7c3aed] shadow-[0_0_18px_rgba(124,58,237,0.45)]">
                <Box className="h-5 w-5 text-white" strokeWidth={2} />
              </div>
              <div>
                <p className="text-[19px] leading-tight text-white">
                  <span className="font-bold">Consultation</span>
                  <br />
                  <span className="font-semibold">Fee </span>
                  <span className="text-[26px] font-extrabold text-[#f0954a]">
                    $150 Only
                  </span>
                </p>
                <p className="mt-2 text-[13px] leading-snug text-[#9c9ab0]">
                  then it will be deduct on
                  <br />
                  actual service fee later on
                </p>
              </div>
            </div>
            {/* connector dot */}
            <span className="absolute right-[-6px] top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-[#8b7cf6] shadow-[0_0_10px_rgba(139,124,246,0.9)]" />
          </div>
        </div>

        {/* Right column — benefits panel */}
        <div className="relative overflow-hidden rounded-[28px] border border-[#3a3568]/60 bg-[#12102a]/70 p-9 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md lg:p-11">
          {/* top gradient rule */}
          <span className="absolute inset-x-0 top-0 h-[3px] bg-[linear-gradient(90deg,#f0954a_0%,#8b6fe8_35%,#7c5fe0_55%,#f0954a_100%)]" />

          <h2 className="text-[15px] font-bold uppercase tracking-wide text-[#f0954a]">
            Benefits of RPL
          </h2>

          <ul className="mt-6 divide-y divide-white/10">
            {rplBenefits.map((benefit) => (
              <li key={benefit.id} className="flex items-start gap-5 py-5 first:pt-2">
                <div
                  className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border text-2xl ${benefit.iconBg} ${benefit.iconBorder}`}
                >
                  {benefit.icon}
                </div>
                <div className="pt-0.5">
                  <p className="text-[18px] font-bold leading-snug text-white">
                    {benefit.title}
                  </p>
                  <p className="mt-1 text-[15px] leading-relaxed text-[#a5a3ba]">
                    {benefit.description}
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
