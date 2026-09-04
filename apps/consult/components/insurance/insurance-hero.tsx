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

          <div className="absolute inset-0 bg-gradient-to-r from-[#292568]/30 via-[#292568]/10 to-[#292568]/30" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1720px] px-5 pb-[155px] pt-10 sm:px-7 sm:pb-[165px] sm:pt-12 md:px-10 md:pb-[175px] md:pt-14 lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(430px,0.95fr)] lg:items-start lg:gap-[50px] lg:px-[82px] lg:pb-[150px] lg:pt-[64px] xl:grid-cols-[minmax(0,760px)_minmax(0,715px)] xl:gap-[60px] xl:px-[96px] 2xl:gap-[75px]">
          <div className="relative min-w-0">
            <h1 className="font-display text-[36px] font-semibold leading-[1.08] tracking-[-0.025em] text-white sm:text-[43px] md:text-[49px] lg:text-[50px] xl:text-[55px]">
              Health Insurance Support
              <br className="hidden sm:block" />
              <span className="sm:hidden"> </span>
              For Students &amp; Visa
              <br className="hidden sm:block" />
              <span className="sm:hidden"> </span>
              Applicants
            </h1>

            <p className="mt-5 max-w-[770px] text-[15px] font-normal leading-[1.75] text-white/95 sm:text-[16px] sm:leading-[1.8] md:text-[17px] lg:text-[17px] xl:text-[18px]">
              If a visa application has been refused, or a visa has been
              cancelled, you may be able to apply for a merits review at the
              Administrative Review Tribunal (ART) — Australia&apos;s tribunal
              for reviewing migration decisions, which replaced the former AAT.
              Strict time limits apply, so speed matters.
            </p>

            <div className="relative mt-8 w-full max-w-[458px] rounded-[8px] border border-[#7435ee] bg-[#302a70]/80 px-5 py-5 backdrop-blur-[1px] sm:px-7 sm:py-[22px] md:px-9 xl:px-[48px] xl:py-[23px]">
              <div className="absolute -right-[6px] top-1/2 h-[11px] w-[11px] -translate-y-1/2 rounded-full bg-[#7333ff] shadow-[0_0_10px_rgba(115,51,255,0.95)] sm:h-[12px] sm:w-[12px]" />

              <div className="flex items-start gap-3 sm:gap-[14px]">
                <Image
                  src="/images/insurance-consultation-fee-icon.png"
                  alt="Consultation Fee"
                  width={52}
                  height={52}
                  className="mt-[1px] h-[38px] w-[38px] shrink-0 object-contain sm:h-[43px] sm:w-[43px]"
                />

                <div className="min-w-0 flex-1">
                  <p className="text-[19px] font-semibold leading-[1.08] text-white sm:text-[21px] md:text-[23px]">
                    Consultation
                  </p>

                  <div className="mt-[3px] flex flex-wrap items-end gap-x-[9px] gap-y-2">
                    <div>
                      <p className="text-[19px] font-semibold leading-none text-white sm:text-[21px] md:text-[23px]">
                        Fee
                      </p>

                      <div className="mt-[6px] h-[2px] w-[46px] bg-white/80 sm:w-[53px]" />
                    </div>

                    <p className="text-[24px] font-bold leading-none text-[#ff9817] sm:text-[27px] md:text-[30px]">
                      $150 Only
                    </p>
                  </div>

                  <p className="mt-[10px] text-[11px] leading-[1.25] text-white/95 sm:text-[12px] md:text-[13px]">
                    then it will be deduct on
                    <br />
                    actual service fee later on
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-20 mt-10 w-full sm:mt-12 md:mt-14 lg:mt-[52px] lg:self-start lg:translate-y-[55px] xl:mt-[52px] xl:translate-y-[70px]">
            <div className="relative mx-auto flex w-full max-w-[690px] flex-col overflow-hidden rounded-[16px] border border-[#78685d] bg-[#19164b] px-5 pb-3 pt-7 shadow-[0_16px_38px_rgba(12,9,51,0.2)] sm:rounded-[18px] sm:px-7 md:px-9 lg:h-[585px] lg:px-[42px] lg:pb-[24px] lg:pt-[27px] xl:h-[590px] xl:px-[49px]">
              <div className="absolute left-4 right-4 top-0 h-[4px] rounded-full bg-gradient-to-r from-[#f59618] via-[#d9617e] to-[#f59618] sm:left-5 sm:right-5 sm:h-[5px]" />

              <p className="shrink-0 text-[15px] font-semibold text-[#ff9817] sm:text-[16px] lg:text-[17px]">
                We Help With
              </p>

              <div className="mt-4 flex flex-1 flex-col sm:mt-[18px]">
                {insuranceSupportItems.map((item, index) => (
                  <div
                    key={item.title}
                    className={`flex items-start gap-4 py-5 sm:items-center sm:gap-5 sm:py-[22px] lg:min-h-0 lg:flex-1 lg:py-0 ${
                      index !== insuranceSupportItems.length - 1
                        ? "border-b border-white/10"
                        : ""
                    }`}
                  >
                    <div
                      className={`flex h-[46px] w-[46px] shrink-0 items-center justify-center overflow-hidden rounded-[9px] border sm:h-[51px] sm:w-[51px] sm:rounded-[10px] ${item.wrapperClassName}`}
                    >
                      <Image
                        src={item.icon}
                        alt={item.alt}
                        width={60}
                        height={60}
                        className={`object-contain ${item.iconClassName}`}
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h2 className="text-[16px] font-semibold leading-[1.35] text-white sm:text-[17px] lg:text-[18px]">
                        {item.title}
                      </h2>

                      <p className="mt-1 max-w-[560px] text-[14px] font-normal leading-[1.6] text-[#9996b2] sm:text-[15px] sm:leading-[1.65] lg:text-[16px]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-[-1px] left-0 z-[5] h-[100px] w-full sm:h-[125px] md:h-[150px] lg:h-[175px]">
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