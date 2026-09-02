"use client";

import Image from "next/image";
import Link from "next/link";
import { Box } from "lucide-react";

import { refusalTimeline } from "@/constants/visa-refusal";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

interface VisaRefusedHeroProps {
  backgroundImageSrc?: string;
}

export default function VisaRefusedHero({
  backgroundImageSrc = "/images/education-hero.png",
}: VisaRefusedHeroProps) {
  return (
    <section className="relative w-full bg-[#fff7e9] pb-[28px]">
      <div className="relative min-h-[700px] overflow-hidden bg-[#272365] text-white">
        {/* BACKGROUND IMAGE */}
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
          <div className="absolute inset-y-0 left-0 w-[52%] bg-gradient-to-r from-[#252160]/55 via-[#252160]/20 to-transparent" />
          <div className="absolute inset-y-0 right-0 w-[46%] bg-gradient-to-l from-[#252160]/48 to-transparent" />
          <div className="absolute inset-0 bg-[#443c91]/10" />
        </div>

        {/* CONTENT */}
        <div className="relative z-20 mx-auto w-full max-w-[80rem] px-6 pt-16 md:pt-20">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-[0.97fr_1.03fr] lg:gap-[64px] xl:gap-[78px]">
            {/* LEFT */}
            <div className="relative z-20 max-w-[760px]">
              <RevealWrapper>
                <h1 className="text-[44px] font-semibold leading-[1.05] tracking-tight text-white sm:text-[50px] lg:text-[50px]">
                  Your Visa Was Refused. <span className="text-[#ff9418]">It&apos;s Not Over.</span>
                </h1>
              </RevealWrapper>

              <RevealWrapper delay={0.12}>
                <p className="mt-[24px] max-w-[720px] text-[17px] leading-[1.8] text-white/95 sm:text-[18px] lg:text-[19px]">
                  If a visa application has been refused, or a visa has been
                  cancelled, you may be able to apply for a merits review at the
                  Administrative Review Tribunal (ART) — Australia&apos;s tribunal
                  for reviewing migration decisions, which replaced the former AAT.
                  Strict time limits apply, so speed matters.
                </p>
              </RevealWrapper>

              {/* FEE CARDS */}
              <RevealWrapper delay={0.24}>
                <div className="relative mt-[40px] grid w-full max-w-[680px] grid-cols-1 gap-[22px] md:grid-cols-[1fr_1.06fr]">
                  <div className="relative flex min-h-[132px] items-center rounded-[8px] border border-[#7935f7] bg-[#312a70]/82 px-[24px] py-[18px] backdrop-blur-[2px]">
                    <div className="flex w-full items-start gap-[14px]">
                      <div className="relative mt-[2px] flex h-[43px] w-[43px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#7358f7] to-[#b29aff] shadow-[0_0_18px_rgba(143,108,255,0.36)]">
                        <Box className="h-[20px] w-[20px] text-white" />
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

                  <div className="relative flex min-h-[132px] items-center rounded-[8px] border border-[#a77722] bg-[#312a70]/82 px-[24px] py-[18px] backdrop-blur-[2px]">
                    <div className="flex items-start gap-[14px]">
                      <div className="relative mt-[2px] flex h-[43px] w-[43px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#7358f7] to-[#b29aff] shadow-[0_0_18px_rgba(143,108,255,0.36)]">
                        <Box className="h-[20px] w-[20px] text-white" />
                      </div>
                      <div>
                        <p className="text-[18px] font-semibold leading-[1.18] text-white">
                          Time Limits Apply
                        </p>
                        <div className="mt-[4px] h-[2px] w-[48px] bg-white" />
                        <p className="mt-[16px] text-[12px] leading-[1.2] text-white/90">
                          contact us immediately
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

              {/* CTAs */}
              <RevealWrapper delay={0.3}>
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
              </RevealWrapper>
            </div>

            {/* RIGHT — REFUSAL TIMELINE CARD */}
            <RevealWrapper
              delay={0.18}
              className="relative z-30 mx-auto w-full max-w-[675px] lg:mt-[40px] lg:mx-0"
            >
              <div className="relative overflow-hidden rounded-[18px] border border-[#8a7b62] bg-[#191451]/97 px-[28px] pb-[16px] pt-[28px] shadow-[0_18px_45px_rgba(11,8,48,0.25)]">
                <div className="absolute left-[24px] right-[24px] top-0 h-[4px] overflow-hidden rounded-full">
                  <div className="h-full w-full bg-gradient-to-r from-[#ff9418] via-[#9d32e2] to-[#ff9418]" />
                </div>

                <p className="text-[15px] font-medium text-[#ff9418]">
                  What Happens After Refusal?
                </p>
                <p className="mt-1 text-[13px] text-[#c9c7db]">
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
            </RevealWrapper>
          </div>
        </div>

        {/* WAVE */}
        <div className="pointer-events-none absolute bottom-0 left-0 z-10 h-[155px] w-full">
          <svg
            viewBox="0 0 1600 180"
            preserveAspectRatio="none"
            className="block h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="refusalHeroWave" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#d8d2ff" />
                <stop offset="23%" stopColor="#f3edff" />
                <stop offset="46%" stopColor="#fff7e9" />
                <stop offset="100%" stopColor="#fff7e9" />
              </linearGradient>
              <filter id="refusalHeroGlow" x="-20%" y="-60%" width="140%" height="220%">
                <feGaussianBlur stdDeviation="10" />
              </filter>
            </defs>
            <path
              d="M0 88 C100 52 152 18 245 30 C346 43 412 103 506 108 C592 114 653 62 742 56 C841 50 861 77 949 36 C1047 -8 1097 7 1177 21 C1272 39 1356 -3 1464 14 C1517 23 1555 39 1600 48"
              fill="none"
              stroke="#9a89ff"
              strokeWidth="18"
              opacity="0.22"
              filter="url(#refusalHeroGlow)"
            />
            <path
              d="M0 88 C100 52 152 18 245 30 C346 43 412 103 506 108 C592 114 653 62 742 56 C841 50 861 77 949 36 C1047 -8 1097 7 1177 21 C1272 39 1356 -3 1464 14 C1517 23 1555 39 1600 48 L1600 181 L0 181 Z"
              fill="url(#refusalHeroWave)"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
