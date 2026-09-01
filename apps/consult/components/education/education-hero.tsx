"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { GraduationCap, Briefcase, PlaneTakeoff, Home, Box } from "lucide-react";

/**
 * Hero Section — "Your Global Education Journey Starts Here"
 * ------------------------------------------------------------------
 * Pixel-match notes (against the 2576×1295 reference):
 * - Background: near-black → deep indigo/purple radial + linear blend,
 *   with a faded visa/passport document image layered underneath and
 *   a soft dark "wave" mask at the bottom.
 * - Left column: display heading, supporting paragraph, bordered
 *   "Consultation Fee" callout card with a small connector dot.
 * - Right column: glass-panel card with a 3-color gradient top rule
 *   (orange → violet → orange) listing the 4-step study-to-PR pathway.
 *
 * Swap the background photo by dropping your image at
 * `/public/hero-bg.jpg` (or pass `backgroundImageSrc`).
 * Replace the heading font import below if you have the exact
 * brand font — I used "Baloo 2" as the closest rounded-geometric
 * match to the reference headline.
 */

interface PathwayStep {
  icon: ReactNode;
  iconBg: string;
  iconBorder: string;
  title: string;
  description: string;
}

const PATHWAY_STEPS: PathwayStep[] = [
  {
    icon: <GraduationCap className="h-6 w-6 text-[#f3d9ae]" strokeWidth={2} />,
    iconBg: "bg-[#3a3020]",
    iconBorder: "border-[#e8a94e]/50",
    title: "Subclass 500 — Student Visa",
    description: "Study at any CRICOS-registered institution. Work 48hrs/fortnight.",
  },
  {
    icon: <Briefcase className="h-6 w-6 text-[#f0d3b3]" strokeWidth={2} />,
    iconBg: "bg-[#4a2f1a]",
    iconBorder: "border-[#c97a3d]/50",
    title: "Graduate & Build Experience",
    description: "Complete your course. Build Australian work experience.",
  },
  {
    icon: <PlaneTakeoff className="h-6 w-6 text-[#cfe3ff]" strokeWidth={2} />,
    iconBg: "bg-[#1c3a68]",
    iconBorder: "border-[#4d8fe0]/50",
    title: "Subclass 485 — Temporary Graduate",
    description: "Stay and work in Australia for up to 6 years after graduating.",
  },
  {
    icon: <Home className="h-6 w-6 text-[#d9d3ff]" strokeWidth={2} />,
    iconBg: "bg-[#2e2a63]",
    iconBorder: "border-[#7a6fe0]/50",
    title: "Permanent Residency",
    description: "+5 PR points for Australian study. Transition via 189/190.",
  },
];

interface HeroSectionProps {
  backgroundImageSrc?: string;
}

export default function HeroSection({
  backgroundImageSrc = "/hero-bg.jpg",
}: HeroSectionProps) {
  return (
    <section className="relative isolate overflow-hidden  px-6 py-20 md:px-16 md:py-28 lg:py-32">
      {/* ---------- Background layers ---------- */}
      <div className="pointer-events-none absolute inset-0 -z-20">
        <Image
          src={backgroundImageSrc}
          alt=""
          fill
          priority
          className="object-cover "
        />
      </div>
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: "#2A2662E5",
        }}
      />
      {/* bottom wave mask */}
      <svg
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 w-full text-[#FEF3DF]"
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        fill="currentColor"
      >
        <path d="M0,120 C240,200 420,40 720,90 C1020,140 1200,20 1440,80 L1440,200 L0,200 Z" />
      </svg>

      {/* ---------- Content ---------- */}
      <div className="relative mx-auto grid max-w-[77rem] grid-cols-1 gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        {/* Left column */}
        <div className="flex flex-col ">
          <h1 className="max-w-[560px] text-[42px] font-semibold leading-[1.08] tracking-tight text-white sm:text-[52px] lg:text-[50px]">
            Your Global Education Journey Starts Here
          </h1>

          <p className="mt-7 max-w-[560px] text-[17px] leading-[1.7] text-[#b4b2c4] lg:text-[18px]">
            Course search, application, and enrolment support across bachelor&apos;s,
            master&apos;s, diploma and certificate programs — through to your
            Confirmation of Enrolment (CoE), the document your student visa
            application is built on.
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

        {/* Right column — pathway card */}
        <div className="relative overflow-hidden rounded-[28px] border border-[#3a3568]/60 bg-[#12102a]/70 p-9 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md lg:p-11">
          {/* top gradient rule */}
          <span className="absolute inset-x-0 top-0 h-[3px] bg-[linear-gradient(90deg,#f0954a_0%,#8b6fe8_35%,#7c5fe0_55%,#f0954a_100%)]" />

          <h2 className="text-[15px] font-bold uppercase tracking-wide text-[#f0954a]">
            Your Study-to-PR Pathway
          </h2>

          <ul className="mt-6 divide-y divide-white/10">
            {PATHWAY_STEPS.map((step) => (
              <li key={step.title} className="flex items-start gap-5 py-5 first:pt-2">
                <div
                  className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border ${step.iconBg} ${step.iconBorder}`}
                >
                  {step.icon}
                </div>
                <div className="pt-0.5">
                  <p className="text-[18px] font-bold leading-snug text-white">
                    {step.title}
                  </p>
                  <p className="mt-1 text-[15px] leading-relaxed text-[#a5a3ba]">
                    {step.description}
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