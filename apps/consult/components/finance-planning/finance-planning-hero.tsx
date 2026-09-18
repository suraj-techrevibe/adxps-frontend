import Image from "next/image";

import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

interface FinancePlanningHeroProps {
  backgroundImageSrc?: string;
}

export default function FinancePlanningSection({
  backgroundImageSrc = "/images/education-hero.png",
}: FinancePlanningHeroProps) {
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

          <div className="absolute inset-y-0 left-0 w-[78%] bg-gradient-to-r from-[#252160]/60 via-[#252160]/22 to-transparent sm:w-[68%] md:w-[62%] xl:w-[52%]" />

          <div className="absolute inset-y-0 right-0 w-[72%] bg-gradient-to-l from-[#252160]/50 to-transparent sm:w-[62%] md:w-[58%] xl:w-[46%]" />

          <div className="absolute inset-0 bg-[#443c91]/10" />
        </div>

        <div className="relative z-20 mx-auto w-full max-w-[80rem] px-3 pb-[115px] pt-9 min-[390px]:px-4 min-[390px]:pb-[125px] sm:px-6 sm:pb-[140px] sm:pt-12 md:px-8 md:pb-[150px] md:pt-14 lg:px-10 lg:pb-[160px] lg:pt-16 xl:px-6 xl:pb-[155px] xl:pt-20">
          <div className="grid grid-cols-1 gap-9 sm:gap-11 md:gap-12 xl:grid-cols-[0.97fr_1.03fr] xl:gap-[78px]">
            <div className="relative z-20 min-w-0 max-w-[760px]">
              <RevealWrapper>
                <h1 className="text-[32px] font-bold leading-[1.08] tracking-tight text-white min-[390px]:text-[35px] sm:text-[42px] md:text-[48px] lg:text-[52px] xl:text-[58px] xl:leading-[1.05]">
                  We Help You Plan Your Finances
                </h1>
              </RevealWrapper>

              <RevealWrapper delay={0.12}>
                <p className="mt-5 max-w-[720px] text-[14px] leading-[1.7] text-white/95 min-[390px]:text-[15px] sm:mt-6 sm:text-[16px] sm:leading-[1.8] md:text-[17px] md:leading-8 lg:text-[18px] xl:text-[19px]">
                  The cost of studying abroad extends well beyond tuition;
                  without a clear plan, it catches most students off guard.
                </p>
              </RevealWrapper>

              <RevealWrapper delay={0.24}>
                <div className="relative mt-7 grid w-full max-w-[680px] grid-cols-1 gap-3 min-[360px]:grid-cols-2 min-[390px]:gap-4 sm:mt-9 sm:gap-5 md:gap-[22px] xl:mt-[40px]">
                  <div className="relative flex min-h-[132px] min-w-0 items-center rounded-[10px] border border-[#7935f7] bg-[#312a70]/82 px-3 py-4 backdrop-blur-[2px] min-[390px]:px-4 sm:min-h-[138px] sm:px-5 sm:py-[18px] md:min-h-[132px] md:px-[24px]">
                    <div className="flex w-full min-w-0 flex-col items-start gap-3 sm:flex-row sm:gap-[14px]">
                      <div className="relative flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#7358f7] to-[#b29aff] shadow-[0_0_18px_rgba(143,108,255,0.36)] min-[390px]:h-[39px] min-[390px]:w-[39px] sm:mt-[2px] sm:h-[43px] sm:w-[43px]">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-[17px] w-[17px] sm:h-5 sm:w-5"
                        >
                          <circle cx="12" cy="12" r="10" />
                          <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" />
                          <path d="M12 18V6" />
                        </svg>
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-[13px] font-semibold leading-[1.2] text-white min-[390px]:text-[14px] sm:text-[17px] md:text-[18px]">
                          Initial Consultation
                        </p>

                        <div className="mt-2 flex flex-wrap items-end gap-x-2 gap-y-1.5 sm:mt-1">
                          <span className="border-b-2 border-white pb-[2px] text-[13px] font-semibold leading-none text-white min-[390px]:text-[14px] sm:text-[17px] md:text-[18px]">
                            Fee
                          </span>

                          <span className="text-[18px] font-bold leading-none text-[#ff9418] min-[390px]:text-[19px] sm:text-[22px] md:text-[24px]">
                            $150 Only
                          </span>
                        </div>

                        <p className="mt-3 text-[9.5px] leading-[1.3] text-white/90 min-[390px]:text-[10px] sm:text-[11px] md:text-[12px]">
                          then it will be deduct on
                          <br />
                          actual service fee later on
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="relative flex min-h-[132px] min-w-0 items-center rounded-[10px] border border-[#a77722] bg-[#312a70]/82 px-3 py-4 backdrop-blur-[2px] min-[390px]:px-4 sm:min-h-[138px] sm:px-5 sm:py-[18px] md:min-h-[132px] md:px-[24px]">
                    <div className="flex w-full min-w-0 flex-col items-start gap-3 sm:flex-row sm:gap-[14px]">
                      <div className="relative flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#7358f7] to-[#b29aff] shadow-[0_0_18px_rgba(143,108,255,0.36)] min-[390px]:h-[39px] min-[390px]:w-[39px] sm:mt-[2px] sm:h-[43px] sm:w-[43px]">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-[17px] w-[17px] sm:h-5 sm:w-5"
                        >
                          <circle cx="12" cy="12" r="10" />
                          <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" />
                          <path d="M12 18V6" />
                        </svg>
                      </div>

                      <div className="min-w-0">
                        <p className="text-[13px] font-semibold leading-[1.2] text-white min-[390px]:text-[14px] sm:text-[17px] md:text-[18px]">
                          Government Fee Paid
                        </p>

                        <div className="mt-2 h-[2px] w-[36px] bg-white min-[390px]:w-[40px] sm:mt-[5px] sm:w-[48px]" />

                        <p className="mt-3 text-[9.5px] leading-[1.3] text-white/90 min-[390px]:text-[10px] sm:mt-4 sm:text-[11px] md:text-[12px]">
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
              className="relative z-30 mx-auto w-full max-w-[900px] xl:mx-0 xl:mt-[40px] xl:max-w-[675px]"
            >
              <div className="relative overflow-hidden rounded-[16px] border border-[#8a7b62] bg-[#191451]/97 px-4 pb-5 pt-6 shadow-[0_18px_45px_rgba(11,8,48,0.25)] min-[390px]:px-5 sm:rounded-[18px] sm:px-6 sm:pt-7 md:px-7 xl:px-[28px] xl:pb-[16px] xl:pt-[28px]">
                <div className="absolute left-4 right-4 top-0 h-[4px] overflow-hidden rounded-full sm:left-6 sm:right-6">
                  <div className="h-full w-full bg-gradient-to-r from-[#ff9418] via-[#9d32e2] to-[#ff9418]" />
                </div>

                <p className="text-[13px] font-medium text-[#ff9418] min-[390px]:text-[14px] sm:text-[15px]">
                  What We Help Students With
                </p>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:mt-6 sm:gap-4 md:grid-cols-2 md:gap-5 xl:mt-10 xl:flex xl:flex-col xl:gap-10">
                  <div className="flex min-w-0 items-start gap-3 rounded-[12px] border border-white/10 bg-white/[0.02] p-3.5 min-[390px]:p-4 sm:gap-4 sm:rounded-[14px] sm:p-5 xl:rounded-none xl:border-0 xl:bg-transparent xl:p-0">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F28C28]/20 text-[#F28C28] min-[390px]:h-10 min-[390px]:w-10 sm:h-11 sm:w-11 xl:h-12 xl:w-12">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-[18px] w-[18px] sm:h-6 sm:w-6"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <circle cx="12" cy="12" r="6" />
                        <circle cx="12" cy="12" r="2" />
                      </svg>
                    </div>

                    <div className="min-w-0">
                      <h4 className="break-words text-[14px] font-bold leading-tight text-white min-[390px]:text-[15px] sm:text-[17px] xl:text-lg">
                        Career Counselling
                      </h4>

                      <p className="mt-1 break-words text-[11px] leading-[1.55] text-[#a5a3ba] min-[390px]:text-[12px] sm:text-[13px] sm:leading-relaxed xl:text-base">
                        Identify your path and country comparison guidance.
                      </p>
                    </div>
                  </div>

                  <div className="flex min-w-0 items-start gap-3 rounded-[12px] border border-white/10 bg-white/[0.02] p-3.5 min-[390px]:p-4 sm:gap-4 sm:rounded-[14px] sm:p-5 xl:rounded-none xl:border-0 xl:bg-transparent xl:p-0">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#5A9CF8]/20 text-[#5A9CF8] min-[390px]:h-10 min-[390px]:w-10 sm:h-11 sm:w-11 xl:h-12 xl:w-12">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-[18px] w-[18px] sm:h-6 sm:w-6"
                      >
                        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                        <path d="M6 12v5c3 3 9 3 12 0v-5" />
                      </svg>
                    </div>

                    <div className="min-w-0">
                      <h4 className="break-words text-[14px] font-bold leading-tight text-white min-[390px]:text-[15px] sm:text-[17px] xl:text-lg">
                        Admissions Support
                      </h4>

                      <p className="mt-1 break-words text-[11px] leading-[1.55] text-[#a5a3ba] min-[390px]:text-[12px] sm:text-[13px] sm:leading-relaxed xl:text-base">
                        University, college and institute application and offer
                        support.
                      </p>
                    </div>
                  </div>

                  <div className="flex min-w-0 items-start gap-3 rounded-[12px] border border-white/10 bg-white/[0.02] p-3.5 min-[390px]:p-4 sm:gap-4 sm:rounded-[14px] sm:p-5 xl:rounded-none xl:border-0 xl:bg-transparent xl:p-0">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F28C28]/20 text-[#F28C28] min-[390px]:h-10 min-[390px]:w-10 sm:h-11 sm:w-11 xl:h-12 xl:w-12">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-[18px] w-[18px] sm:h-6 sm:w-6"
                      >
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <polyline points="14 2 14 8 20 8" />
                        <line x1="16" y1="13" x2="8" y2="13" />
                        <line x1="16" y1="17" x2="8" y2="17" />
                        <polyline points="10 9 9 9 8 9" />
                      </svg>
                    </div>

                    <div className="min-w-0">
                      <h4 className="break-words text-[14px] font-bold leading-tight text-white min-[390px]:text-[15px] sm:text-[17px] xl:text-lg">
                        Statement Preparation
                      </h4>

                      <p className="mt-1 break-words text-[11px] leading-[1.55] text-[#a5a3ba] min-[390px]:text-[12px] sm:text-[13px] sm:leading-relaxed xl:text-base">
                        Genuine student statements, SOPs and essay guidance.
                      </p>
                    </div>
                  </div>

                  <div className="flex min-w-0 items-start gap-3 rounded-[12px] border border-white/10 bg-white/[0.02] p-3.5 min-[390px]:p-4 sm:gap-4 sm:rounded-[14px] sm:p-5 xl:rounded-none xl:border-0 xl:bg-transparent xl:p-0">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#5A9CF8]/20 text-[#5A9CF8] min-[390px]:h-10 min-[390px]:w-10 sm:h-11 sm:w-11 xl:h-12 xl:w-12">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-[18px] w-[18px] sm:h-6 sm:w-6"
                      >
                        <path d="M9 11l3 3L22 4" />
                        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                      </svg>
                    </div>

                    <div className="min-w-0">
                      <h4 className="break-words text-[14px] font-bold leading-tight text-white min-[390px]:text-[15px] sm:text-[17px] xl:text-lg">
                        Visa Lodgement Support
                      </h4>

                      <p className="mt-1 break-words text-[11px] leading-[1.55] text-[#a5a3ba] min-[390px]:text-[12px] sm:text-[13px] sm:leading-relaxed xl:text-base">
                        Complete visa application, documentation, and
                        lodgement.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </RevealWrapper>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-0 left-0 z-10 h-[90px] w-full min-[390px]:h-[100px] sm:h-[120px] md:h-[135px] xl:h-[155px]">
          <svg
            viewBox="0 0 1600 180"
            preserveAspectRatio="none"
            className="block h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="financeHeroWave"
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
                id="financeHeroGlow"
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
              filter="url(#financeHeroGlow)"
            />

            <path
              d="M0 88 C100 52 152 18 245 30 C346 43 412 103 506 108 C592 114 653 62 742 56 C841 50 861 77 949 36 C1047 -8 1097 7 1177 21 C1272 39 1356 -3 1464 14 C1517 23 1555 39 1600 48 L1600 181 L0 181 Z"
              fill="url(#financeHeroWave)"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}