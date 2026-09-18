"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import {
  GraduationCap,
  Briefcase,
  PlaneTakeoff,
  Home,
  Box,
} from "lucide-react";

import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

interface PathwayStep {
  icon: ReactNode;
  iconBg: string;
  iconBorder: string;
  title: string;
  description: string;
}

const PATHWAY_STEPS: PathwayStep[] = [
  {
    icon: (
      <GraduationCap
        className="h-5 w-5 text-[#f3d9ae] sm:h-6 sm:w-6"
        strokeWidth={2}
      />
    ),
    iconBg: "bg-[#3a3020]",
    iconBorder: "border-[#e8a94e]/50",
    title: "Subclass 500 — Student Visa",
    description:
      "Study at any CRICOS-registered institution. Work 48hrs/fortnight.",
  },
  {
    icon: (
      <Briefcase
        className="h-5 w-5 text-[#f0d3b3] sm:h-6 sm:w-6"
        strokeWidth={2}
      />
    ),
    iconBg: "bg-[#4a2f1a]",
    iconBorder: "border-[#c97a3d]/50",
    title: "Graduate & Build Experience",
    description:
      "Complete your course. Build Australian work experience.",
  },
  {
    icon: (
      <PlaneTakeoff
        className="h-5 w-5 text-[#cfe3ff] sm:h-6 sm:w-6"
        strokeWidth={2}
      />
    ),
    iconBg: "bg-[#1c3a68]",
    iconBorder: "border-[#4d8fe0]/50",
    title: "Subclass 485 — Temporary Graduate",
    description:
      "Stay and work in Australia for up to 6 years after graduating.",
  },
  {
    icon: (
      <Home
        className="h-5 w-5 text-[#d9d3ff] sm:h-6 sm:w-6"
        strokeWidth={2}
      />
    ),
    iconBg: "bg-[#2e2a63]",
    iconBorder: "border-[#7a6fe0]/50",
    title: "Permanent Residency",
    description:
      "+5 PR points for Australian study. Transition via 189/190.",
  },
];

interface HeroSectionProps {
  backgroundImageSrc?: string;
}

export default function HeroSection({
  backgroundImageSrc = "/images/education-hero.png",
}: HeroSectionProps) {
  return (
    <section className="relative w-full bg-[#fff7e9] pb-[20px] sm:pb-[24px] xl:pb-[28px]">
      <div className="relative overflow-hidden bg-[#272365] text-white xl:min-h-[700px]">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src={backgroundImageSrc}
            alt=""
            fill
            priority
            quality={100}
            sizes="100vw"
            className="object-cover object-center"
          />

          <div className="absolute inset-0 bg-[#292568]/82" />

          <div className="absolute inset-y-0 left-0 w-[82%] bg-gradient-to-r from-[#252160]/65 via-[#252160]/30 to-transparent sm:w-[72%] md:w-[65%] xl:w-[52%]" />

          <div className="absolute inset-y-0 right-0 w-[72%] bg-gradient-to-l from-[#252160]/55 to-transparent sm:w-[62%] md:w-[55%] xl:w-[46%]" />

          <div className="absolute inset-0 bg-[#443c91]/10" />
        </div>

        <div className="relative z-20 mx-auto w-full max-w-[80rem] px-4 pb-[115px] pt-10 sm:px-6 sm:pb-[130px] sm:pt-12 md:px-8 md:pb-[145px] md:pt-14 lg:px-10 lg:pt-16 xl:px-6 xl:pb-[155px] xl:pt-20">
          <div className="grid grid-cols-1 gap-9 sm:gap-10 md:gap-12 xl:grid-cols-[0.97fr_1.03fr] xl:gap-[78px]">
            <div className="relative z-20 min-w-0 max-w-[760px] xl:max-w-none">
              <RevealWrapper>
                <h1 className="max-w-[760px] text-[33px] font-bold leading-[1.08] tracking-tight text-white min-[390px]:text-[36px] sm:text-[42px] md:text-[48px] lg:text-[52px] xl:text-[58px] xl:leading-[1.05]">
                  Your Global Education Journey Starts Here
                </h1>
              </RevealWrapper>

              <RevealWrapper delay={0.12}>
                <p className="mt-5 max-w-[720px] text-[14px] leading-[1.7] text-white/95 min-[390px]:text-[15px] sm:mt-6 sm:text-[16px] sm:leading-[1.8] md:text-[17px] lg:text-[18px] xl:text-[19px]">
                  Course search, application, and enrolment support across
                  bachelor&apos;s, master&apos;s, diploma and certificate
                  programs — through to your Confirmation of Enrolment (CoE),
                  the document your student visa application is built on.
                </p>
              </RevealWrapper>

              <RevealWrapper delay={0.24}>
                <div className="relative mt-7 grid w-full max-w-[760px] grid-cols-1 gap-3 min-[390px]:gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5 md:mt-9 xl:mt-[40px] xl:max-w-[680px] xl:grid-cols-[1fr_1.06fr] xl:gap-[22px]">
                  <div className="relative flex min-h-[116px] items-center rounded-[10px] border border-[#7935f7] bg-[#312a70]/82 px-4 py-4 backdrop-blur-[2px] sm:min-h-[124px] sm:px-5 md:min-h-[128px] xl:min-h-[132px] xl:rounded-[8px] xl:px-[24px] xl:py-[18px]">
                    <div className="flex w-full min-w-0 items-start gap-3 xl:gap-[14px]">
                      <div className="relative mt-[2px] flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#7358f7] to-[#b29aff] shadow-[0_0_18px_rgba(143,108,255,0.36)] sm:h-[40px] sm:w-[40px] xl:h-[43px] xl:w-[43px]">
                        <Box className="h-[17px] w-[17px] text-white sm:h-[18px] sm:w-[18px] xl:h-[20px] xl:w-[20px]" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-[15px] font-semibold leading-[1.18] text-white sm:text-[16px] xl:text-[18px]">
                          Initial Consultation
                        </p>

                        <div className="mt-1 flex flex-wrap items-end gap-x-2 gap-y-1 xl:mt-[2px]">
                          <span className="border-b-2 border-white pb-[2px] text-[15px] font-semibold leading-none text-white sm:text-[16px] xl:text-[18px]">
                            Fee
                          </span>

                          <span className="text-[20px] font-bold leading-none text-[#ff9418] sm:text-[21px] xl:text-[24px]">
                            $150 Only
                          </span>
                        </div>

                        <p className="mt-3 text-[10.5px] leading-[1.35] text-white/90 sm:text-[11px] xl:mt-[13px] xl:text-[12px] xl:leading-[1.15]">
                          then it will be deduct on
                          <br />
                          actual service fee later on
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="relative flex min-h-[116px] items-center rounded-[10px] border border-[#a77722] bg-[#312a70]/82 px-4 py-4 backdrop-blur-[2px] sm:min-h-[124px] sm:px-5 md:min-h-[128px] xl:min-h-[132px] xl:rounded-[8px] xl:px-[24px] xl:py-[18px]">
                    <div className="flex min-w-0 items-start gap-3 xl:gap-[14px]">
                      <div className="relative mt-[2px] flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#7358f7] to-[#b29aff] shadow-[0_0_18px_rgba(143,108,255,0.36)] sm:h-[40px] sm:w-[40px] xl:h-[43px] xl:w-[43px]">
                        <Box className="h-[17px] w-[17px] text-white sm:h-[18px] sm:w-[18px] xl:h-[20px] xl:w-[20px]" />
                      </div>

                      <div className="min-w-0">
                        <p className="text-[15px] font-semibold leading-[1.18] text-white sm:text-[16px] xl:text-[18px]">
                          Government Fee Paid
                        </p>

                        <div className="mt-[4px] h-[2px] w-[44px] bg-white sm:w-[48px]" />

                        <p className="mt-3 text-[10.5px] leading-[1.35] text-white/90 sm:text-[11px] xl:mt-[16px] xl:text-[12px] xl:leading-[1.2]">
                          separately by you
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pointer-events-none absolute left-[49.3%] top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center xl:flex">
                    <span className="h-[12px] w-[12px] rounded-full bg-[#712cff] shadow-[0_0_9px_rgba(113,44,255,0.9)]" />
                    <span className="mx-[7px] h-px w-[7px] bg-white/20" />
                    <span className="h-[12px] w-[12px] rounded-full bg-[#d89b20] shadow-[0_0_9px_rgba(216,155,32,0.9)]" />
                  </div>
                </div>
              </RevealWrapper>
            </div>

            <RevealWrapper
              delay={0.18}
              className="relative z-30 mx-auto w-full max-w-[780px] xl:mx-0 xl:mt-[40px] xl:max-w-[675px]"
            >
              <div className="relative overflow-hidden rounded-[16px] border border-[#8a7b62] bg-[#191451]/97 px-4 pb-4 pt-5 shadow-[0_18px_45px_rgba(11,8,48,0.25)] sm:rounded-[18px] sm:px-5 sm:pb-5 md:px-6 md:pb-6 xl:px-5 xl:pb-4">
                <div className="absolute left-4 right-4 top-0 h-[4px] overflow-hidden rounded-full sm:left-[24px] sm:right-[24px]">
                  <div className="h-full w-full bg-gradient-to-r from-[#ff9418] via-[#9d32e2] to-[#ff9418]" />
                </div>

                <div className="flex items-center justify-between gap-3">
                  <p className="text-[13px] font-medium text-[#ff9418] sm:text-[14px]">
                    Your Study-to-PR Pathway
                  </p>

                  <span className="hidden rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-white/65 sm:inline-flex xl:hidden">
                    4 Steps
                  </span>
                </div>

                <ul className="mt-4 grid grid-cols-1 gap-3 sm:mt-5 md:grid-cols-2 md:gap-4 xl:mt-8 xl:block xl:divide-y xl:divide-white/10">
                  {PATHWAY_STEPS.map((step, index) => (
                    <li
                      key={step.title}
                      className="relative flex min-h-[118px] items-start gap-3 rounded-[12px] border border-white/[0.08] bg-white/[0.025] p-4 sm:min-h-[124px] sm:gap-4 md:min-h-[132px] xl:min-h-0 xl:gap-5 xl:rounded-none xl:border-0 xl:bg-transparent xl:px-0 xl:py-6 xl:first:pt-2"
                    >
                      <div className="absolute right-3 top-3 text-[10px] font-semibold text-white/20 md:text-[11px] xl:hidden">
                        0{index + 1}
                      </div>

                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border text-lg sm:h-10 sm:w-10 ${step.iconBg} ${step.iconBorder}`}
                      >
                        {step.icon}
                      </div>

                      <div className="min-w-0 flex-1 pt-0.5 pr-4 xl:pr-0">
                        <p className="text-[13px] font-bold leading-snug text-white sm:text-[14px] md:text-[15px]">
                          {step.title}
                        </p>

                        <p className="mt-1.5 text-[11.5px] leading-[1.55] text-[#a5a3ba] sm:text-[12px] md:text-[13px] xl:mt-1 xl:leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealWrapper>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-0 left-0 z-10 h-[95px] w-full sm:h-[115px] md:h-[130px] xl:h-[155px]">
          <svg
            viewBox="0 0 1600 180"
            preserveAspectRatio="none"
            className="block h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="eduHeroWave"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#d8d2ff" />
                <stop offset="23%" stopColor="#f3edff" />
                <stop offset="46%" stopColor="#fff7e9" />
                <stop offset="100%" stopColor="#fff7e9" />
              </linearGradient>

              <filter
                id="eduHeroGlow"
                x="-20%"
                y="-60%"
                width="140%"
                height="220%"
              >
                <feGaussianBlur stdDeviation="10" />
              </filter>
            </defs>

            <path
              d="M0 88 C100 52 152 18 245 30 C346 43 412 103 506 108 C592 114 653 62 742 56 C841 50 861 77 949 36 C1047 -8 1097 7 1177 21 C1272 39 1356 -3 1464 14 C1517 23 1555 39 1600 48"
              fill="none"
              stroke="#9a89ff"
              strokeWidth="18"
              opacity="0.22"
              filter="url(#eduHeroGlow)"
            />

            <path
              d="M0 88 C100 52 152 18 245 30 C346 43 412 103 506 108 C592 114 653 62 742 56 C841 50 861 77 949 36 C1047 -8 1097 7 1177 21 C1272 39 1356 -3 1464 14 C1517 23 1555 39 1600 48 L1600 181 L0 181 Z"
              fill="url(#eduHeroWave)"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}