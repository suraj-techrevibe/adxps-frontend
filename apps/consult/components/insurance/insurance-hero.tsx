import Image from "next/image";

const insuranceSupportItems = [
  {
    title: "OSHC Guidance",
    description:
      "Expert advice on selecting and understanding Overseas Student Health Cover.",
    icon: "/images/insurance-oshc-guidance-icon.png",
    alt: "OSHC Guidance",
    iconClassName: "h-[27px] w-[27px] sm:h-[29px] sm:w-[29px]",
    wrapperClassName:
      "border-[#9c622c] bg-[linear-gradient(145deg,#4b3c63,#322d5d)]",
  },
  {
    title: "Student Visa Health Planning",
    description:
      "Health insurance planning to meet specific student visa requirements.",
    icon: "/images/insurance-student-health-planning-icon.png",
    alt: "Student Visa Health Planning",
    iconClassName: "h-[28px] w-[28px] sm:h-[30px] sm:w-[30px]",
    wrapperClassName:
      "border-[#9c622c] bg-[linear-gradient(145deg,#4b3c63,#322d5d)]",
  },
  {
    title: "Policy Duration & COE",
    description:
      "Aligning policy duration with your Confirmation of Enrolment (COE).",
    icon: "/images/insurance-policy-duration-icon.png",
    alt: "Policy Duration and COE",
    iconClassName: "h-full w-full",
    wrapperClassName: "border-transparent bg-transparent",
  },
  {
    title: "Family & Dependent Cover",
    description:
      "Assistance with renewing or extending your health cover.",
    icon: "/images/insurance-family-cover-icon.png",
    alt: "Family and Dependent Cover",
    iconClassName: "h-[29px] w-[29px] sm:h-[31px] sm:w-[31px]",
    wrapperClassName:
      "border-[#4540a4] bg-[linear-gradient(145deg,#302d6b,#252359)]",
  },
];

export default function InsuranceHero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#fff7e9]">
      <div className="relative overflow-hidden bg-[#2d286d]">
        <div className="absolute inset-0">
          <Image
            src="/images/insurance-hero-background.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />

          <div className="absolute inset-0 bg-[#292568]/85" />

          <div className="absolute inset-0 bg-gradient-to-r from-[#292568]/35 via-[#292568]/12 to-[#292568]/35" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[80rem] px-3 pb-[115px] pt-10 min-[390px]:px-4 sm:px-6 sm:pb-[135px] sm:pt-12 md:px-8 md:pb-[150px] md:pt-14 lg:px-10 lg:pb-[155px] lg:pt-16 xl:grid xl:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] xl:items-start xl:gap-8 xl:px-6 xl:pb-[150px] xl:pt-[64px] 2xl:gap-10">
          <div className="relative min-w-0">
            <h1 className="max-w-[600px] font-display text-[34px] font-semibold leading-[1.08] tracking-[-0.025em] text-white min-[390px]:text-[37px] sm:text-[43px] md:text-[48px] lg:text-[52px] xl:text-[54px]">
              Health Insurance Support
              <br className="hidden sm:block" />
              <span className="sm:hidden"> </span>
              For Students &amp; Visa
              <br className="hidden sm:block" />
              <span className="sm:hidden"> </span>
              Applicants
            </h1>

            <p className="mt-5 max-w-[620px] text-[14px] font-normal leading-[1.7] text-white/95 min-[390px]:text-[15px] sm:text-[16px] sm:leading-[1.8] md:text-[17px] xl:text-[18px]">
              If a visa application has been refused, or a visa has been
              cancelled, you may be able to apply for a merits review at the
              Administrative Review Tribunal (ART) — Australia&apos;s tribunal
              for reviewing migration decisions, which replaced the former AAT.
              Strict time limits apply, so speed matters.
            </p>

            <div className="relative mt-7 w-full max-w-[500px] rounded-[10px] border border-[#7435ee] bg-[#302a70]/80 px-4 py-4 backdrop-blur-[1px] min-[390px]:px-5 min-[390px]:py-5 sm:mt-8 sm:px-7 sm:py-[22px] md:px-8 xl:max-w-[458px] xl:px-[48px] xl:py-[23px]">
              <div className="absolute -right-[6px] top-1/2 h-[11px] w-[11px] -translate-y-1/2 rounded-full bg-[#7333ff] shadow-[0_0_10px_rgba(115,51,255,0.95)] sm:h-[12px] sm:w-[12px]" />

              <div className="flex items-start gap-3 sm:gap-[14px]">
                <Image
                  src="/images/insurance-consultation-fee-icon.png"
                  alt="Consultation Fee"
                  width={52}
                  height={52}
                  className="mt-[1px] h-[36px] w-[36px] shrink-0 object-contain min-[390px]:h-[38px] min-[390px]:w-[38px] sm:h-[43px] sm:w-[43px]"
                />

                <div className="min-w-0 flex-1">
                  <p className="text-[17px] font-semibold leading-[1.08] text-white min-[390px]:text-[18px] sm:text-[21px] md:text-[23px]">
                    Consultation
                  </p>

                  <div className="mt-[4px] flex flex-wrap items-end gap-x-2 gap-y-2">
                    <div>
                      <p className="text-[17px] font-semibold leading-none text-white min-[390px]:text-[18px] sm:text-[21px] md:text-[23px]">
                        Fee
                      </p>

                      <div className="mt-[6px] h-[2px] w-[42px] bg-white/80 sm:w-[53px]" />
                    </div>

                    <p className="text-[21px] font-bold leading-none text-[#ff9817] min-[390px]:text-[23px] sm:text-[27px] md:text-[30px]">
                      $150 Only
                    </p>
                  </div>

                  <p className="mt-[10px] text-[10px] leading-[1.3] text-white/95 min-[390px]:text-[11px] sm:text-[12px] md:text-[13px]">
                    then it will be deduct on
                    <br />
                    actual service fee later on
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-20 mt-9 w-full sm:mt-11 md:mt-12 xl:mt-0 xl:self-start xl:justify-self-end">
            <div className="relative mx-auto w-full max-w-[820px] overflow-hidden rounded-[16px] border border-[#78685d] bg-[#19164b] px-4 pb-4 pt-6 shadow-[0_16px_38px_rgba(12,9,51,0.2)] min-[390px]:px-5 sm:rounded-[18px] sm:px-6 sm:pb-5 sm:pt-7 md:px-7 xl:mx-0 xl:flex xl:h-[560px] xl:max-w-[560px] xl:flex-col xl:px-8 xl:pb-6 xl:pt-7 2xl:max-w-[575px]">
              <div className="absolute left-4 right-4 top-0 h-[4px] rounded-full bg-gradient-to-r from-[#f59618] via-[#d9617e] to-[#f59618] sm:left-5 sm:right-5 sm:h-[5px]" />

              <p className="text-[13px] font-semibold text-[#ff9817] min-[390px]:text-[14px] sm:text-[16px] xl:shrink-0 xl:text-[17px]">
                We Help With
              </p>

              <div className="mt-4 grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 min-[390px]:gap-4 sm:mt-5 sm:gap-5 xl:flex xl:flex-1 xl:flex-col xl:gap-0">
                {insuranceSupportItems.map((item, index) => (
                  <div
                    key={item.title}
                    className={`flex min-h-[185px] flex-col items-start rounded-[14px] border border-white/[0.08] bg-white/[0.035] p-4 transition-colors duration-300 hover:bg-white/[0.06] min-[390px]:min-h-[195px] sm:min-h-[210px] sm:rounded-[16px] sm:p-5 md:min-h-[220px] xl:min-h-0 xl:flex-1 xl:flex-row xl:items-center xl:gap-5 xl:rounded-none xl:border-x-0 xl:border-t-0 xl:bg-transparent xl:p-0 xl:hover:bg-transparent ${
                      index !== insuranceSupportItems.length - 1
                        ? "xl:border-b xl:border-white/10"
                        : "xl:border-b-0"
                    }`}
                  >
                    <div
                      className={`flex h-[44px] w-[44px] shrink-0 items-center justify-center overflow-hidden rounded-[9px] border sm:h-[48px] sm:w-[48px] xl:h-[51px] xl:w-[51px] xl:rounded-[10px] ${item.wrapperClassName}`}
                    >
                      <Image
                        src={item.icon}
                        alt={item.alt}
                        width={60}
                        height={60}
                        className={`object-contain ${item.iconClassName}`}
                      />
                    </div>

                    <div className="mt-4 min-w-0 flex-1 xl:mt-0">
                      <h2 className="text-[14px] font-semibold leading-[1.3] text-white min-[390px]:text-[15px] sm:text-[17px] xl:text-[18px]">
                        {item.title}
                      </h2>

                      <p className="mt-2 text-[11px] font-normal leading-[1.6] text-[#aaa7bf] min-[390px]:text-[11.5px] sm:text-[13px] sm:leading-6 md:text-[14px] xl:mt-1 xl:max-w-[460px] xl:text-[15px] xl:leading-[1.6]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-[-1px] left-0 z-[5] h-[95px] w-full sm:h-[115px] md:h-[135px] lg:h-[150px] xl:h-[175px]">
          <svg
            viewBox="0 0 1810 180"
            preserveAspectRatio="none"
            className="h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="insuranceWaveFill"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#d9d5f6" />
                <stop offset="16%" stopColor="#ece8f5" />
                <stop offset="36%" stopColor="#fff7e9" />
                <stop offset="100%" stopColor="#fff7e9" />
              </linearGradient>
            </defs>

            <path
              d="M0 107
                 C90 82 157 45 232 43
                 C350 40 421 124 568 126
                 C695 128 775 67 889 61
                 C1007 55 1084 110 1188 111
                 C1314 112 1402 39 1512 35
                 C1614 31 1718 69 1810 81
                 L1810 180
                 L0 180
                 Z"
              fill="url(#insuranceWaveFill)"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}