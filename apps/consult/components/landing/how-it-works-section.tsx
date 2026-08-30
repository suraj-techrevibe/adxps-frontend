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

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="relative w-full overflow-hidden bg-[#fff7e9]"
    >
      {/* Purple background behind the upper part of the Figma card */}
      <div className="pointer-events-none absolute left-0 top-0 h-[340px] w-full bg-[#17115e]" />

      {/* Desktop - exact Figma composition */}
      <div className="relative z-10 hidden w-full lg:block">
        <RevealWrapper>
          <div className="mx-auto w-full max-w-[1534px]">
            <Image
              src="/images/how-it-works-figma-card.png"
              alt="How it works: four steps from first conversation to a lodged application"
              width={1534}
              height={680}
              quality={100}
              priority
              className="h-auto w-full"
              sizes="1534px"
            />
          </div>
        </RevealWrapper>
      </div>

      {/* Mobile / Tablet version */}
      <div className="relative z-10 px-5 py-14 md:px-10 lg:hidden">
        <RevealWrapper>
          <div className="rounded-[34px] bg-[#a2a29f] px-5 pb-8 pt-10 md:px-8">
            {/* Mobile Heading */}
            <div className="text-center text-[#29256d]">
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

            {/* Mobile Steps */}
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {steps.map((step, index) => (
                <div
                  key={step.number}
                  className="relative min-h-[270px] overflow-hidden rounded-[28px] border border-[#29256d]/25 bg-white/10 px-6 py-7 text-center text-[#29256d]"
                >
                  {/* Accent */}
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