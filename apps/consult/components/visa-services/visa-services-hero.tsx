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
    <section className="relative w-full bg-[#fff7e9] pb-5 sm:pb-6 xl:pb-[28px]">
      <div className="relative overflow-hidden bg-[#272365] text-white xl:min-h-[700px]">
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

          <div className="absolute inset-0 bg-[#292568]/82" />

          <div className="absolute inset-y-0 left-0 w-[82%] bg-gradient-to-r from-[#252160]/65 via-[#252160]/30 to-transparent sm:w-[72%] md:w-[64%] xl:w-[52%]" />

          <div className="absolute inset-y-0 right-0 w-[72%] bg-gradient-to-l from-[#252160]/55 to-transparent sm:w-[62%] md:w-[56%] xl:w-[46%]" />

          <div className="absolute inset-0 bg-[#443c91]/10" />
        </div>

        <div className="relative z-20 mx-auto w-full max-w-[80rem] px-3 pb-[115px] pt-10 min-[390px]:px-4 sm:px-6 sm:pb-[135px] sm:pt-12 md:px-8 md:pb-[150px] md:pt-14 lg:px-10 lg:pt-16 xl:px-6 xl:pb-[155px] xl:pt-20">
          <div className="grid grid-cols-1 gap-9 sm:gap-10 md:gap-12 xl:grid-cols-[0.97fr_1.03fr] xl:gap-[78px]">
            <div className="relative z-20 max-w-[760px]">
              <RevealWrapper>
                <h1 className="text-[33px] font-bold leading-[1.06] tracking-tight text-white min-[390px]:text-[36px] sm:text-[42px] md:text-[48px] lg:text-[52px] xl:text-[58px]">
                  Visa Services
                </h1>
              </RevealWrapper>

              <RevealWrapper delay={0.12}>
                <p className="mt-5 max-w-[720px] text-[14px] leading-[1.7] text-white/95 min-[390px]:text-[15px] sm:mt-6 sm:text-[16px] sm:leading-[1.75] md:text-[17px] lg:text-[18px] xl:text-[19px] xl:leading-[1.8]">
                  Eligibility checks, document preparation and lodgement for
                  five visa subclasses. Government charges below are the base
                  Visa Application Charge from 1 July 2026 for the primary
                  applicant — verify your exact figure at
                  immi.homeaffairs.gov.au, since add-ons for partners, children
                  and English requirements change the total.
                </p>
              </RevealWrapper>

              <RevealWrapper delay={0.24}>
                <div className="relative mt-7 grid w-full max-w-[720px] grid-cols-1 gap-3 min-[390px]:grid-cols-2 min-[390px]:gap-4 sm:mt-8 sm:gap-5 md:mt-9 xl:mt-10 xl:max-w-[680px] xl:grid-cols-[1fr_1.06fr] xl:gap-[22px]">
                  <div className="relative flex min-h-[116px] items-center rounded-[10px] border border-[#7935f7] bg-[#312a70]/82 px-3 py-4 backdrop-blur-[2px] min-[390px]:px-4 sm:min-h-[124px] sm:px-5 md:min-h-[128px] xl:min-h-[132px] xl:rounded-[8px] xl:px-[24px] xl:py-[18px]">
                    <div className="flex w-full min-w-0 items-start gap-2.5 min-[390px]:gap-3 xl:gap-[14px]">
                      <div className="relative mt-[2px] flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#7358f7] to-[#b29aff] shadow-[0_0_18px_rgba(143,108,255,0.36)] min-[390px]:h-[38px] min-[390px]:w-[38px] sm:h-[40px] sm:w-[40px] xl:h-[43px] xl:w-[43px]">
                        <BoxIcon className="h-[16px] w-[16px] text-white min-[390px]:h-[17px] min-[390px]:w-[17px] xl:h-[20px] xl:w-[20px]" />

                        <SparklesIcon className="absolute -bottom-[3px] -right-[3px] h-[9px] w-[9px] text-white xl:h-[11px] xl:w-[11px]" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-[13px] font-semibold leading-[1.2] text-white min-[390px]:text-[14px] sm:text-[16px] xl:text-[18px]">
                          Initial Consultation
                        </p>

                        <div className="mt-1.5 flex flex-wrap items-end gap-x-1.5 gap-y-1">
                          <span className="border-b-2 border-white pb-[2px] text-[13px] font-semibold leading-none text-white min-[390px]:text-[14px] sm:text-[16px] xl:text-[18px]">
                            Fee
                          </span>

                          <span className="text-[17px] font-bold leading-none text-[#ff9418] min-[390px]:text-[18px] sm:text-[21px] xl:text-[24px]">
                            $150 Only
                          </span>
                        </div>

                        <p className="mt-2.5 text-[9px] leading-[1.3] text-white/90 min-[390px]:text-[9.5px] sm:text-[11px] xl:mt-[13px] xl:text-[12px]">
                          then it will be deduct on
                          <br />
                          actual service fee later on
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="relative flex min-h-[116px] items-center rounded-[10px] border border-[#a77722] bg-[#312a70]/82 px-3 py-4 backdrop-blur-[2px] min-[390px]:px-4 sm:min-h-[124px] sm:px-5 md:min-h-[128px] xl:min-h-[132px] xl:rounded-[8px] xl:px-[24px] xl:py-[18px]">
                    <div className="flex min-w-0 items-start gap-2.5 min-[390px]:gap-3 xl:gap-[14px]">
                      <div className="relative mt-[2px] flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#7358f7] to-[#b29aff] shadow-[0_0_18px_rgba(143,108,255,0.36)] min-[390px]:h-[38px] min-[390px]:w-[38px] sm:h-[40px] sm:w-[40px] xl:h-[43px] xl:w-[43px]">
                        <BoxIcon className="h-[16px] w-[16px] text-white min-[390px]:h-[17px] min-[390px]:w-[17px] xl:h-[20px] xl:w-[20px]" />

                        <SparklesIcon className="absolute -bottom-[3px] -right-[3px] h-[9px] w-[9px] text-white xl:h-[11px] xl:w-[11px]" />
                      </div>

                      <div className="min-w-0">
                        <p className="text-[13px] font-semibold leading-[1.2] text-white min-[390px]:text-[14px] sm:text-[16px] xl:text-[18px]">
                          Government Fee Paid
                        </p>

                        <div className="mt-1.5 h-[2px] w-[38px] bg-white sm:w-[44px] xl:w-[48px]" />

                        <p className="mt-2.5 text-[9px] leading-[1.3] text-white/90 min-[390px]:text-[9.5px] sm:text-[11px] xl:mt-[16px] xl:text-[12px]">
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
              className="relative z-30 mx-auto w-full max-w-[780px] xl:mx-0 xl:-mt-[28px] xl:max-w-[675px]"
            >
              <div className="relative overflow-hidden rounded-[16px] border border-[#8a7b62] bg-[#191451]/97 px-4 pb-4 pt-5 shadow-[0_18px_45px_rgba(11,8,48,0.25)] sm:rounded-[18px] sm:px-5 sm:pb-5 sm:pt-6 md:px-6 md:pb-6 xl:min-h-[665px] xl:px-[28px] xl:pb-[16px] xl:pt-[28px]">
                <div className="absolute left-4 right-4 top-0 h-[4px] overflow-hidden rounded-full sm:left-6 sm:right-6">
                  <div className="h-full w-full bg-gradient-to-r from-[#ff9418] via-[#9d32e2] to-[#ff9418]" />
                </div>

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[12px] font-medium text-[#ff9418] min-[390px]:text-[13px] sm:text-[14px] xl:text-[15px]">
                      Example Visa Type Portfolio
                    </p>

                    <div className="mt-3 flex items-end gap-2 sm:mt-4 xl:mt-[17px]">
                      <span className="text-[34px] font-bold leading-none text-white min-[390px]:text-[36px] sm:text-[40px] xl:text-[45px]">
                        4
                      </span>

                      <span className="pb-[2px] text-[15px] leading-none text-white min-[390px]:text-[16px] sm:text-[19px] xl:text-[23px]">
                        / 7 Types
                      </span>
                    </div>
                  </div>

                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.12em] text-white/55 sm:text-[10px] xl:hidden">
                    Visa Options
                  </span>
                </div>

                <p className="mt-3 text-[12px] text-white/90 min-[390px]:text-[13px] sm:mt-4 sm:text-[14px] xl:text-[15px]">
                  Discover the right visa for your needs
                </p>

                <div className="mt-5 space-y-4 sm:mt-6 sm:space-y-5 md:mt-7 xl:mt-[32px] xl:space-y-[17px]">
                  {portfolioBars.map((item) => (
                    <div
                      key={item.label}
                      className="grid grid-cols-[minmax(0,1fr)_28px] items-center gap-2.5 min-[390px]:grid-cols-[minmax(0,1fr)_30px] sm:grid-cols-[minmax(0,1fr)_34px] sm:gap-3 xl:grid-cols-[minmax(0,1fr)_38px] xl:gap-[14px]"
                    >
                      <div className="min-w-0 md:grid md:grid-cols-[minmax(220px,1fr)_minmax(160px,1fr)] md:items-center md:gap-5 xl:grid-cols-[minmax(195px,1fr)_minmax(150px,1.1fr)] xl:gap-[18px]">
                        <p className="text-[11px] leading-snug text-white/70 min-[390px]:text-[12px] sm:text-[13px] md:truncate md:text-[14px] xl:text-[15px]">
                          {item.label}
                        </p>

                        <div className="relative mt-2 h-[6px] overflow-hidden rounded-full bg-[#423985] md:mt-0">
                          <div
                            className="absolute bottom-0 left-0 top-0 rounded-full bg-[#ff9418]"
                            style={{
                              width: item.width,
                            }}
                          />
                        </div>
                      </div>

                      <span className="text-right text-[11px] font-semibold text-[#ff9418] min-[390px]:text-[12px] sm:text-[13px] md:text-[14px] xl:text-[15px]">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 grid grid-cols-1 gap-2 min-[390px]:grid-cols-2 sm:mt-7 sm:gap-3 xl:grid-cols-1 xl:gap-[7px]">
                  {otherVisaTypes.map((visa) => (
                    <div
                      key={visa}
                      className="flex min-h-[54px] items-center rounded-[9px] border border-[#c4bfe9] bg-gradient-to-r from-[#5b558d]/72 to-[#56517f]/92 px-3 min-[390px]:min-h-[58px] sm:px-4 xl:min-h-[48px] xl:px-[20px]"
                    >
                      <p className="min-w-0 text-[10.5px] leading-[1.4] text-[#bcb5ef] min-[390px]:text-[11px] sm:text-[12px] md:text-[13px] xl:text-[15px]">
                        {visa}
                      </p>
                    </div>
                  ))}
                </div>

                <Link
                  prefetch={false}
                  href="#visa-pathway"
                  className="group mt-3 flex min-h-[50px] items-center justify-between gap-3 rounded-[9px] border border-[#a97936] bg-gradient-to-r from-[#5a527c]/72 to-[#50496f]/92 px-4 text-[12px] font-medium text-[#ff9418] transition-colors hover:border-[#ff9418] min-[390px]:text-[13px] sm:min-h-[54px] sm:px-5 sm:text-[14px] xl:mt-[7px] xl:min-h-[49px] xl:px-[20px] xl:text-[15px]"
                >
                  <span className="min-w-0">
                    Check Your Eligibility — All Types
                  </span>

                  <ArrowRightIcon className="h-[16px] w-[16px] shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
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