"use client";

import Image from "next/image";
import { Box } from "lucide-react";

import { rplBenefits } from "@/constants/rpl";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

interface RplAssessmentHeroProps {
  backgroundImageSrc?: string;
}

export default function RplAssessmentHero({
  backgroundImageSrc = "/images/education-hero.png",
}: RplAssessmentHeroProps) {
  return (
    <section className="relative w-full bg-[#fff7e9] pb-5 sm:pb-6 lg:pb-[28px]">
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

          <div className="absolute inset-y-0 left-0 w-[70%] bg-gradient-to-r from-[#252160]/55 via-[#252160]/20 to-transparent sm:w-[62%] md:w-[58%] xl:w-[52%]" />

          <div className="absolute inset-y-0 right-0 w-[65%] bg-gradient-to-l from-[#252160]/48 to-transparent sm:w-[58%] md:w-[54%] xl:w-[46%]" />

          <div className="absolute inset-0 bg-[#443c91]/10" />
        </div>

        <div className="relative z-20 mx-auto w-full max-w-[80rem] px-4 pb-[125px] pt-10 sm:px-6 sm:pb-[140px] sm:pt-12 md:px-8 md:pb-[155px] md:pt-16 lg:px-10 lg:pb-[165px] xl:px-6 xl:pb-[155px] xl:pt-20">
          <div className="grid grid-cols-1 gap-10 sm:gap-12 xl:grid-cols-[0.97fr_1.03fr] xl:gap-[78px]">
            <div className="relative z-20 max-w-[760px]">
              <RevealWrapper>
                <h1 className="text-[34px] font-bold leading-[1.06] tracking-tight text-white sm:text-[42px] md:text-[50px] lg:text-[54px] xl:text-[58px]">
                  RPL Assessment
                </h1>
              </RevealWrapper>

              <RevealWrapper delay={0.12}>
                <p className="mt-5 max-w-[720px] text-[15px] leading-[1.7] text-white/95 sm:mt-6 sm:text-[17px] sm:leading-[1.75] md:text-[18px] xl:text-[19px] xl:leading-[1.8]">
                  Recognition of Prior Learning (RPL) is an assessment pathway
                  to a nationally recognised qualification issued by a
                  Registered Training Organisation (RTO) — based on the skills
                  and knowledge you already have from work experience and prior
                  training, rather than classroom study.
                </p>
              </RevealWrapper>

              <RevealWrapper delay={0.24}>
                <div className="relative mt-8 grid w-full max-w-[680px] grid-cols-1 gap-4 sm:mt-10 sm:gap-[22px] md:grid-cols-[1fr_1.06fr]">
                  <div className="relative flex min-h-[118px] items-center rounded-[8px] border border-[#7935f7] bg-[#312a70]/82 px-4 py-4 backdrop-blur-[2px] sm:min-h-[126px] sm:px-5 sm:py-[18px] md:min-h-[132px] md:px-[24px]">
                    <div className="flex w-full min-w-0 items-start gap-3 sm:gap-[14px]">
                      <div className="relative mt-[2px] flex h-[39px] w-[39px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#7358f7] to-[#b29aff] shadow-[0_0_18px_rgba(143,108,255,0.36)] sm:h-[43px] sm:w-[43px]">
                        <Box className="h-[18px] w-[18px] text-white sm:h-[20px] sm:w-[20px]" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-[16px] font-semibold leading-[1.18] text-white sm:text-[18px]">
                          Initial Consultation
                        </p>

                        <div className="mt-[4px] flex flex-wrap items-end gap-x-2 gap-y-2">
                          <span className="border-b-2 border-white pb-[2px] text-[16px] font-semibold leading-none text-white sm:text-[18px]">
                            Fee
                          </span>

                          <span className="text-[21px] font-bold leading-none text-[#ff9418] sm:text-[24px]">
                            $150 Only
                          </span>
                        </div>

                        <p className="mt-[11px] text-[11px] leading-[1.2] text-white/90 sm:mt-[13px] sm:text-[12px]">
                          then it will be deduct on
                          <br />
                          actual service fee later on
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="relative flex min-h-[118px] items-center rounded-[8px] border border-[#a77722] bg-[#312a70]/82 px-4 py-4 backdrop-blur-[2px] sm:min-h-[126px] sm:px-5 sm:py-[18px] md:min-h-[132px] md:px-[24px]">
                    <div className="flex min-w-0 items-start gap-3 sm:gap-[14px]">
                      <div className="relative mt-[2px] flex h-[39px] w-[39px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#7358f7] to-[#b29aff] shadow-[0_0_18px_rgba(143,108,255,0.36)] sm:h-[43px] sm:w-[43px]">
                        <Box className="h-[18px] w-[18px] text-white sm:h-[20px] sm:w-[20px]" />
                      </div>

                      <div className="min-w-0">
                        <p className="text-[16px] font-semibold leading-[1.18] text-white sm:text-[18px]">
                          Government Fee Paid
                        </p>

                        <div className="mt-[4px] h-[2px] w-[44px] bg-white sm:w-[48px]" />

                        <p className="mt-[13px] text-[11px] leading-[1.2] text-white/90 sm:mt-[16px] sm:text-[12px]">
                          separately by you
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pointer-events-none absolute left-[49.3%] top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center md:flex">
                    <span className="h-[12px] w-[12px] rounded-full bg-[#712cff] shadow-[0_0_9px_rgba(113,44,255,0.9)]" />
                    <span className="mx-[7px] h-px w-[7px] bg-white/20" />
                    <span className="h-[12px] w-[12px] rounded-full bg-[#d89b20] shadow-[0_0_9px_rgba(216,155,32,0.9)]" />
                  </div>
                </div>
              </RevealWrapper>
            </div>

            <RevealWrapper
              delay={0.18}
              className="relative z-30 mx-auto w-full max-w-[675px] xl:mx-0 xl:mt-[40px]"
            >
              <div className="relative overflow-hidden rounded-[14px] border border-[#8a7b62] bg-[#191451]/97 px-4 pb-3 pt-6 shadow-[0_18px_45px_rgba(11,8,48,0.25)] sm:rounded-[18px] sm:px-6 sm:pb-4 sm:pt-7 md:px-7 xl:px-[28px] xl:pb-[16px] xl:pt-[28px]">
                <div className="absolute left-4 right-4 top-0 h-[4px] overflow-hidden rounded-full sm:left-6 sm:right-6">
                  <div className="h-full w-full bg-gradient-to-r from-[#ff9418] via-[#9d32e2] to-[#ff9418]" />
                </div>

                <p className="text-[14px] font-medium text-[#ff9418] sm:text-[15px]">
                  Benefits of RPL
                </p>

                <ul className="mt-4 divide-y divide-white/10 sm:mt-5 md:mt-6">
                  {rplBenefits.map((benefit) => (
                    <li
                      key={benefit.id}
                      className="flex items-start gap-3 py-4 first:pt-2 sm:gap-4 sm:py-5 md:gap-5"
                    >
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border text-xl sm:h-12 sm:w-12 sm:rounded-xl sm:text-[22px] md:h-14 md:w-14 md:text-2xl ${benefit.iconBg} ${benefit.iconBorder}`}
                      >
                        {benefit.icon}
                      </div>

                      <div className="min-w-0 pt-0.5">
                        <p className="text-[16px] font-bold leading-snug text-white sm:text-[17px] md:text-[18px]">
                          {benefit.title}
                        </p>

                        <p className="mt-1 text-[13px] leading-[1.6] text-[#a5a3ba] sm:text-[14px] md:text-[15px] md:leading-relaxed">
                          {benefit.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealWrapper>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-0 left-0 z-10 h-[100px] w-full sm:h-[120px] md:h-[140px] xl:h-[155px]">
          <svg
            viewBox="0 0 1600 180"
            preserveAspectRatio="none"
            className="block h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="rplHeroWave" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#d8d2ff" />
                <stop offset="23%" stopColor="#f3edff" />
                <stop offset="46%" stopColor="#fff7e9" />
                <stop offset="100%" stopColor="#fff7e9" />
              </linearGradient>

              <filter
                id="rplHeroGlow"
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
              filter="url(#rplHeroGlow)"
            />

            <path
              d="M0 88 C100 52 152 18 245 30 C346 43 412 103 506 108 C592 114 653 62 742 56 C841 50 861 77 949 36 C1047 -8 1097 7 1177 21 C1272 39 1356 -3 1464 14 C1517 23 1555 39 1600 48 L1600 181 L0 181 Z"
              fill="url(#rplHeroWave)"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}