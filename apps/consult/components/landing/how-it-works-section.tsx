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
        className="relative mx-auto hidden w-full max-w-[1810px] lg:block"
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

      <div className="relative z-10 px-5 py-14 md:px-10 lg:hidden">
        <RevealWrapper>
          <div className="relative overflow-hidden rounded-[34px] bg-[#999996] px-5 pb-8 pt-10 md:px-8">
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

            <div className="pointer-events-none absolute -left-[18%] top-[6%] h-[310px] w-[420px] rounded-full bg-[#fff7e9]/25 blur-[2px]" />

            <div className="relative z-10 text-center text-[#29256d]">
              <div className="flex items-center justify-center gap-3">
                <svg
                  viewBox="0 0 30 30"
                  fill="none"
                  className="h-6 w-6"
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

                <p className="text-sm font-medium uppercase tracking-[0.22em]">
                  How It Works
                </p>
              </div>

              <h2 className="mx-auto mt-5 max-w-[650px] text-3xl font-bold leading-tight sm:text-4xl">
                Four steps from first conversation to a lodged application
              </h2>
            </div>

            <div className="relative z-10 mt-10 grid gap-5 md:grid-cols-2">
              {steps.map((step, index) => (
                <div
                  key={step.number}
                  className="relative min-h-[270px] overflow-hidden rounded-[28px] border border-[#29256d]/25 bg-white/10 px-6 py-7 text-center text-[#29256d]"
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
                    className="text-[46px] leading-none text-transparent"
                    style={{
                      WebkitTextStroke: "1.2px #2b2768",
                    }}
                  >
                    {step.number}
                  </span>

                  <h3 className="mt-5 text-xl font-semibold leading-tight">
                    {step.title}
                  </h3>

                  <p className="mx-auto mt-5 max-w-[290px] text-base leading-7">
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