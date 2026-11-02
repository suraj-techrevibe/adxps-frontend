import React from "react";
import Image from "next/image";

import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

const steps = [
  {
    number: "01",
    title: "Book a consultation",
    description:
      "We review your background, course or occupation, and current visa status.",
    accent: "#2d286f",
  },
  {
    number: "02",
    title: "Eligibility & document check",
    description:
      "We confirm which visa or pathway fits and list exactly what evidence you need.",
    accent: "#ff9418",
  },
  {
    number: "03",
    title: "Education Services",
    description:
      "We help you choose and enrol in Australian universities.",
    accent: "#5744f4",
  },
  {
    number: "04",
    title: "Education Services",
    description:
      "We help you choose and enrol in Australian universities.",
    accent:
      "linear-gradient(90deg,#5744f4 0%,#bd639f 50%,#ff9418 100%)",
  },
];

const unit = (value: number) => `${value / 18.1}cqw`;

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="relative w-full overflow-hidden bg-[#fff7e9]"
    >
      <div
        className="relative mx-auto hidden w-full max-w-[1810px] xl:block"
        style={{
          containerType: "inline-size",
        }}
      >
        <div
          className="relative w-full"
          style={{
            aspectRatio: "1810 / 831",
          }}
        >
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 1810 831"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="
                M0 0
                H1810
                V274

                C1810 322
                 1786 348
                 1732 372

                C1628 420
                 1518 413
                 1408 384

                C1294 354
                 1200 303
                 1082 278

                C980 256
                 880 257
                 780 268

                C672 280
                 586 291
                 482 285

                C362 278
                 266 267
                 170 279

                C111 287
                 87 313
                 54 324

                C28 332
                 8 313
                 0 276

                Z
              "
              fill="#17115e"
            />
          </svg>

          <RevealWrapper>
            <div
              className="absolute z-10"
              style={{
                left: unit(129),
                top: unit(75),
                width: unit(1534),
              }}
            >
              <Image
                src="/images/how-it-works-figma-card.png"
                alt="How it works: four steps from first conversation to a lodged application"
                width={1534}
                height={680}
                quality={100}
                priority
                className="block h-auto w-full"
                sizes="84.75vw"
              />
            </div>
          </RevealWrapper>
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full px-3 py-12 min-[390px]:px-4 sm:px-6 sm:py-14 md:px-8 md:py-16 lg:px-10 lg:py-20 xl:hidden">
        <div className="mx-auto w-full max-w-[1120px]">
          <RevealWrapper>
            <div className="relative overflow-hidden rounded-[24px] bg-[#999996] px-3 pb-6 pt-7 min-[390px]:px-4 sm:rounded-[28px] sm:px-6 sm:pb-8 sm:pt-9 md:rounded-[34px] md:px-8 md:pb-10 md:pt-10 lg:px-10 lg:pb-12">
              <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.16]">
                <svg
                  viewBox="0 0 800 900"
                  preserveAspectRatio="none"
                  className="h-full w-full"
                  fill="none"
                  aria-hidden="true"
                >
                  {Array.from({ length: 24 }).map((_, index) => {
                    const offset = index * 18;

                    return (
                      <path
                        key={index}
                        d={`M-80 ${230 + offset} C170 ${
                          60 + offset
                        }, 430 ${260 + offset}, 900 ${90 + offset}`}
                        stroke="#2b2768"
                        strokeWidth="1"
                      />
                    );
                  })}
                </svg>
              </div>

              <div className="pointer-events-none absolute -left-[18%] top-[6%] h-[240px] w-[330px] rounded-full bg-[#fff7e9]/25 blur-[2px] sm:h-[310px] sm:w-[420px]" />

              <div className="relative z-10 text-center text-[#29256d]">
                <div className="flex items-center justify-center gap-2 sm:gap-3">
                  <svg
                    viewBox="0 0 30 30"
                    fill="none"
                    className="h-5 w-5 shrink-0 sm:h-6 sm:w-6"
                    aria-hidden="true"
                  >
                    <rect
                      x="5"
                      y="6"
                      width="16"
                      height="16"
                      rx="2.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />

                    <rect
                      x="9"
                      y="9"
                      width="16"
                      height="16"
                      rx="2.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  </svg>

                  <p className="text-[10px] font-medium uppercase tracking-[0.14em] min-[390px]:text-[11px] sm:text-[13px] sm:tracking-[0.2em] md:text-sm md:tracking-[0.22em]">
                    How It Works
                  </p>
                </div>

                <h2 className="mx-auto mt-4 max-w-[720px] text-[27px] font-bold leading-[1.1] min-[390px]:text-[29px] sm:mt-5 sm:text-[34px] sm:leading-tight md:text-[38px] lg:text-[44px]">
                  Four steps from first conversation to a lodged application
                </h2>
              </div>

              <div className="relative z-10 mt-7 grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 min-[390px]:gap-4 sm:mt-9 sm:gap-5 md:mt-10 md:gap-6 lg:grid-cols-4 lg:gap-5">
                {steps.map((step, index) => (
                  <RevealWrapper
                    key={step.number}
                    delay={index * 0.1}
                    className="h-full"
                  >
                    <article className="group relative flex h-full min-h-[235px] flex-col overflow-hidden rounded-[18px] border border-white/20 bg-white/[0.14] px-3 pb-5 pt-5 text-center text-[#29256d] shadow-[0_8px_24px_rgba(42,38,98,0.08)] backdrop-blur-[2px] transition-all duration-300 hover:-translate-y-1 hover:bg-white/20 min-[390px]:min-h-[245px] min-[390px]:px-4 sm:min-h-[270px] sm:rounded-[22px] sm:px-5 sm:pb-6 sm:pt-6 md:min-h-[285px] md:rounded-[26px] md:px-6 lg:min-h-[310px] lg:px-5">
                      <div
                        className="absolute left-0 top-0 h-[5px] w-full"
                        style={{
                          background: step.accent,
                        }}
                      />

                      <div className="mx-auto flex h-[62px] w-[62px] items-center justify-center rounded-full border border-[#29256d]/15 bg-white/15 min-[390px]:h-[66px] min-[390px]:w-[66px] sm:h-[72px] sm:w-[72px]">
                        <span
                          className="text-[32px] font-medium leading-none text-transparent min-[390px]:text-[34px] sm:text-[38px]"
                          style={{
                            WebkitTextStroke: "1.2px #2b2768",
                          }}
                        >
                          {step.number}
                        </span>
                      </div>

                      <h3 className="mt-4 text-[15px] font-semibold leading-[1.25] min-[390px]:text-[16px] sm:mt-5 sm:text-[18px] md:text-[19px] lg:text-[18px] xl:text-[20px]">
                        {step.title}
                      </h3>

                      <p className="mx-auto mt-3 max-w-[260px] text-[11.5px] leading-[1.55] text-[#29256d]/90 min-[390px]:text-[12px] sm:mt-4 sm:text-[14px] sm:leading-6 md:text-[15px] lg:text-[13px] lg:leading-[1.6]">
                        {step.description}
                      </p>

                      <div
                        className="mx-auto mt-auto pt-5"
                        aria-hidden="true"
                      >
                        <span
                          className="block h-[5px] w-[34px] rounded-full transition-all duration-300 group-hover:w-[48px]"
                          style={{
                            background: step.accent,
                          }}
                        />
                      </div>
                    </article>
                  </RevealWrapper>
                ))}
              </div>

              <div className="relative z-10 mx-auto mt-5 hidden max-w-[900px] items-center justify-between px-[11%] lg:flex">
                {steps.slice(0, -1).map((step, index) => (
                  <React.Fragment key={step.number}>
                    <div
                      className="h-[7px] w-[7px] shrink-0 rounded-full"
                      style={{
                        background:
                          steps[index]?.accent,
                      }}
                    />

                    <div className="mx-2 h-px flex-1 bg-[#29256d]/25" />
                  </React.Fragment>
                ))}

                <div
                  className="h-[7px] w-[7px] shrink-0 rounded-full"
                  style={{
                    background:
                      steps[steps.length - 1]?.accent,
                  }}
                />
              </div>
            </div>
          </RevealWrapper>
        </div>
      </div>
    </section>
  );
}