import React from "react";
import Image from "next/image";

import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

const steps = [
  {
    number: "01",
    title: "Book a consultation",
    description:
      "We review your background, course or occupation, and current visa status.",
  },
  {
    number: "02",
    title: "Eligibility & document check",
    description:
      "We confirm which visa or pathway fits and list exactly what evidence you need.",
  },
  {
    number: "03",
    title: "Education Services",
    description:
      "We help you choose and enrol in Australian universities.",
  },
  {
    number: "04",
    title: "Education Services",
    description:
      "We help you choose and enrol in Australian universities.",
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

      <div className="relative z-10 mx-auto w-full max-w-[1100px] px-4 py-12 sm:px-6 sm:py-14 md:px-8 md:py-16 lg:px-10 xl:hidden">
        <RevealWrapper>
          <div className="relative overflow-hidden rounded-[24px] bg-[#999996] px-4 pb-6 pt-8 sm:rounded-[28px] sm:px-6 sm:pb-8 sm:pt-10 md:rounded-[34px] md:px-8">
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

                <p className="text-[11px] font-medium uppercase tracking-[0.16em] sm:text-sm sm:tracking-[0.22em]">
                  How It Works
                </p>
              </div>

              <h2 className="mx-auto mt-4 max-w-[650px] text-[27px] font-bold leading-[1.12] sm:mt-5 sm:text-[32px] sm:leading-tight md:text-[36px] lg:text-[40px]">
                Four steps from first conversation to a lodged application
              </h2>
            </div>

            <div className="relative z-10 mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-5 md:grid-cols-2">
              {steps.map((step, index) => (
                <div
                  key={step.number}
                  className="relative flex min-h-[230px] flex-col overflow-hidden rounded-[20px] border border-[#29256d]/25 bg-white/10 px-4 py-6 text-center text-[#29256d] sm:min-h-[250px] sm:rounded-[24px] sm:px-5 sm:py-7 md:min-h-[270px] md:rounded-[28px] md:px-6"
                >
                  <div
                    className={`absolute left-0 top-0 h-[5px] w-full ${
                      index === 0
                        ? "bg-[#2d286f]"
                        : index === 1
                          ? "bg-[#ff9418]"
                          : index === 2
                            ? "bg-[#5744f4]"
                            : "bg-gradient-to-r from-[#5744f4] via-[#bd639f] to-[#ff9418]"
                    }`}
                  />

                  <span
                    className="text-[38px] leading-none text-transparent sm:text-[42px] md:text-[46px]"
                    style={{
                      WebkitTextStroke: "1.2px #2b2768",
                    }}
                  >
                    {step.number}
                  </span>

                  <h3 className="mt-4 text-[18px] font-semibold leading-tight sm:mt-5 sm:text-xl">
                    {step.title}
                  </h3>

                  <p className="mx-auto mt-4 max-w-[290px] text-[14px] leading-6 sm:mt-5 sm:text-[15px] sm:leading-7 md:text-base">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </RevealWrapper>
      </div>
    </section>
  );
}