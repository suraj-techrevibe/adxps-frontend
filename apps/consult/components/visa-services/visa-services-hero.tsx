import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  BoxIcon,
  SparklesIcon,
} from "lucide-react";

import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

const portfolioBars = [
  {
    label: "Skilled Migration (Subclass 189/190)",
    value: 30,
    width: "100%",
  },
  {
    label: "Student Visas (Subclass 500)",
    value: 20,
    width: "80%",
  },
  {
    label: "Partner Visas (Subclass 820/801)",
    value: 15,
    width: "58%",
  },
  {
    label: "Visitor Visas (Subclass 600)",
    value: 10,
    width: "46%",
  },
  {
    label: "Business Innovation (Subclass 188)",
    value: 5,
    width: "20%",
  },
];

const otherVisaTypes = [
  "Skilled Independent Visa (Subclass 189)",
  "Temporary Graduate Visa (Subclass 485)",
  "Working Holiday Visa (Subclass 417)",
  "Parent Visa (Subclass 103/143)",
];

export function VisaServicesHero() {
  return (
    <section className="relative w-full bg-[#fff7e9] pb-[28px]">
      {/* PURPLE HERO */}
      <div className="relative min-h-[700px] overflow-hidden bg-[#272365] text-white">
        {/* HIGH-QUALITY BACKGROUND IMAGE */}
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/visa-services-hero-bg.png"
            alt=""
            fill
            priority
            quality={100}
            sizes="100vw"
            className="object-cover object-center"
          />

          {/* Main purple Figma overlay */}
          <div className="absolute inset-0 bg-[#292568]/82" />

          {/* Slightly darker left edge */}
          <div className="absolute inset-y-0 left-0 w-[52%] bg-gradient-to-r from-[#252160]/55 via-[#252160]/20 to-transparent" />

          {/* Slightly darker right edge */}
          <div className="absolute inset-y-0 right-0 w-[46%] bg-gradient-to-l from-[#252160]/48 to-transparent" />

          {/* Soft purple tint */}
          <div className="absolute inset-0 bg-[#443c91]/10" />
        </div>

        {/* CONTENT */}
        <div className="relative z-20 mx-auto w-full max-w-[1600px] px-6 pt-[72px] md:px-10 md:pt-[80px] xl:px-[92px] xl:pt-[86px]">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-[0.97fr_1.03fr] lg:gap-[64px] xl:gap-[78px]">
            {/* LEFT */}
            <div className="relative z-20 max-w-[760px]">
              <RevealWrapper>
                <h1 className="text-[44px] font-bold leading-[1.05] tracking-tight text-white sm:text-[50px] lg:text-[58px]">
                  Visa Services
                </h1>
              </RevealWrapper>

              <RevealWrapper delay={0.12}>
                <p className="mt-[24px] max-w-[720px] text-[17px] leading-[1.8] text-white/95 sm:text-[18px] lg:text-[19px]">
                  Eligibility checks, document preparation and lodgement for
                  five visa subclasses. Government charges below are the base
                  Visa Application Charge from 1 July 2026 for the primary
                  applicant — verify your exact figure at
                  immi.homeaffairs.gov.au, since add-ons for partners, children
                  and English requirements change the total.
                </p>
              </RevealWrapper>

              {/* FEE CARDS */}
              <RevealWrapper delay={0.24}>
                <div className="relative mt-[40px] grid w-full max-w-[680px] grid-cols-1 gap-[22px] md:grid-cols-[1fr_1.06fr]">
                  {/* INITIAL CONSULTATION */}
                  <div className="relative flex min-h-[132px] items-center rounded-[8px] border border-[#7935f7] bg-[#312a70]/82 px-[24px] py-[18px] backdrop-blur-[2px]">
                    <div className="flex w-full items-start gap-[14px]">
                      <div className="relative mt-[2px] flex h-[43px] w-[43px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#7358f7] to-[#b29aff] shadow-[0_0_18px_rgba(143,108,255,0.36)]">
                        <BoxIcon className="h-[20px] w-[20px] text-white" />

                        <SparklesIcon className="absolute -bottom-[3px] -right-[3px] h-[11px] w-[11px] text-white" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="whitespace-nowrap text-[18px] font-semibold leading-[1.18] text-white">
                          Initial Consultation
                        </p>

                        <div className="mt-[2px] flex items-end gap-[8px] whitespace-nowrap">
                          <span className="border-b-2 border-white pb-[2px] text-[18px] font-semibold leading-none text-white">
                            Fee
                          </span>

                          <span className="text-[24px] font-bold leading-none text-[#ff9418]">
                            $150 Only
                          </span>
                        </div>

                        <p className="mt-[13px] text-[12px] leading-[1.15] text-white/90">
                          then it will be deduct on
                          <br />
                          actual service fee later on
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* GOVERNMENT FEE */}
                  <div className="relative flex min-h-[132px] items-center rounded-[8px] border border-[#a77722] bg-[#312a70]/82 px-[24px] py-[18px] backdrop-blur-[2px]">
                    <div className="flex items-start gap-[14px]">
                      <div className="relative mt-[2px] flex h-[43px] w-[43px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#7358f7] to-[#b29aff] shadow-[0_0_18px_rgba(143,108,255,0.36)]">
                        <BoxIcon className="h-[20px] w-[20px] text-white" />

                        <SparklesIcon className="absolute -bottom-[3px] -right-[3px] h-[11px] w-[11px] text-white" />
                      </div>

                      <div>
                        <p className="text-[18px] font-semibold leading-[1.18] text-white">
                          Government Fee Paid
                        </p>

                        <div className="mt-[4px] h-[2px] w-[48px] bg-white" />

                        <p className="mt-[16px] text-[12px] leading-[1.2] text-white/90">
                          separately by you
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* CONNECTOR DOTS */}
                  <div className="pointer-events-none absolute left-[49.3%] top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center md:flex">
                    <span className="h-[12px] w-[12px] rounded-full bg-[#712cff] shadow-[0_0_9px_rgba(113,44,255,0.9)]" />

                    <span className="mx-[7px] h-px w-[7px] bg-white/20" />

                    <span className="h-[12px] w-[12px] rounded-full bg-[#d89b20] shadow-[0_0_9px_rgba(216,155,32,0.9)]" />
                  </div>
                </div>
              </RevealWrapper>
            </div>

            {/* RIGHT — VISA PORTFOLIO */}
            <RevealWrapper
              delay={0.18}
              className="relative z-30 mx-auto w-full max-w-[675px] lg:-mt-[28px] lg:mx-0"
            >
              <div className="relative overflow-hidden rounded-[18px] border border-[#8a7b62] bg-[#191451]/97 px-[28px] pb-[16px] pt-[28px] shadow-[0_18px_45px_rgba(11,8,48,0.25)] lg:min-h-[665px]">
                {/* TOP GRADIENT LINE */}
                <div className="absolute left-[24px] right-[24px] top-0 h-[4px] overflow-hidden rounded-full">
                  <div className="h-full w-full bg-gradient-to-r from-[#ff9418] via-[#9d32e2] to-[#ff9418]" />
                </div>

                <p className="text-[15px] font-medium text-[#ff9418]">
                  Example Visa Type Portfolio
                </p>

                <div className="mt-[17px] flex items-end gap-[8px]">
                  <span className="text-[45px] font-bold leading-none text-white">
                    4
                  </span>

                  <span className="pb-[2px] text-[23px] leading-none text-white">
                    / 7 Types
                  </span>
                </div>

                <p className="mt-[17px] text-[15px] text-white/90">
                  Discover the right visa for your needs
                </p>

                {/* PROGRESS BARS */}
                <div className="mt-[32px] space-y-[17px]">
                  {portfolioBars.map((item) => (
                    <div
                      key={item.label}
                      className="grid grid-cols-[minmax(0,1fr)_38px] items-center gap-[14px]"
                    >
                      <div className="grid grid-cols-[minmax(195px,1fr)_minmax(150px,1.1fr)] items-center gap-[18px]">
                        <p className="truncate text-[15px] text-white/70">
                          {item.label}
                        </p>

                        <div className="relative h-[6px] overflow-hidden rounded-full bg-[#423985]">
                          <div
                            className="absolute bottom-0 left-0 top-0 rounded-full bg-[#ff9418]"
                            style={{
                              width: item.width,
                            }}
                          />
                        </div>
                      </div>

                      <span className="text-right text-[15px] font-semibold text-[#ff9418]">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* VISA TYPE ROWS */}
                <div className="mt-[27px] space-y-[7px]">
                  {otherVisaTypes.map((visa) => (
                    <div
                      key={visa}
                      className="flex min-h-[48px] items-center rounded-[9px] border border-[#c4bfe9] bg-gradient-to-r from-[#5b558d]/72 to-[#56517f]/92 px-[20px]"
                    >
                      <p className="text-[15px] text-[#bcb5ef]">
                        {visa}
                      </p>
                    </div>
                  ))}
                </div>

                {/* ELIGIBILITY */}
                <Link
                  prefetch={false}
                  href="#visa-pathway"
                  className="group mt-[7px] flex min-h-[49px] items-center rounded-[9px] border border-[#a97936] bg-gradient-to-r from-[#5a527c]/72 to-[#50496f]/92 px-[20px] text-[15px] font-medium text-[#ff9418]"
                >
                  Check Your Eligibility — All Types

                  <ArrowRightIcon className="ml-[10px] h-[16px] w-[16px] transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </RevealWrapper>
          </div>
        </div>

        {/* FIGMA WAVE */}
        <div className="pointer-events-none absolute bottom-0 left-0 z-10 h-[155px] w-full">
          <svg
            viewBox="0 0 1600 180"
            preserveAspectRatio="none"
            className="block h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="visaHeroWave"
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
                id="visaHeroGlow"
                x="-20%"
                y="-60%"
                width="140%"
                height="220%"
              >
                <feGaussianBlur stdDeviation="10" />
              </filter>
            </defs>

            {/* glow behind wave */}
            <path
              d="
                M0 88
                C100 52 152 18 245 30
                C346 43 412 103 506 108
                C592 114 653 62 742 56
                C841 50 861 77 949 36
                C1047 -8 1097 7 1177 21
                C1272 39 1356 -3 1464 14
                C1517 23 1555 39 1600 48
              "
              fill="none"
              stroke="#9a89ff"
              strokeWidth="18"
              opacity="0.22"
              filter="url(#visaHeroGlow)"
            />

            {/* cream wave */}
            <path
              d="
                M0 88
                C100 52 152 18 245 30
                C346 43 412 103 506 108
                C592 114 653 62 742 56
                C841 50 861 77 949 36
                C1047 -8 1097 7 1177 21
                C1272 39 1356 -3 1464 14
                C1517 23 1555 39 1600 48
                L1600 181
                L0 181
                Z
              "
              fill="url(#visaHeroWave)"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}