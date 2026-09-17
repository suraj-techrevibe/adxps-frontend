import React from "react";
import { FileCheckIcon } from "lucide-react";

import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

const inclusions = [
  {
    number: "01",
    title: "Eligibility Assessment",
    description:
      "A Written Assessment Of Which Visa Subclass Fits Your Circumstances And Your Realistic Chance Of Approval.",
  },
  {
    number: "02",
    title: "Document Checklist & Review",
    description:
      "A Specific List Of Evidence Required For Your Case, With Review Of What You Already Have Before Lodgement.",
  },
  {
    number: "03",
    title: "Application Preparation & Lodgement",
    description:
      "Forms Completed And Lodged Through ImmiAccount, Plus Responses To Any Request For Further Information From The Department.",
  },
];

export function ConsultationInclusionsSection() {
  return (
    <section className="relative w-full bg-[#fff7e9] px-6 pb-12 pt-2 md:pb-16 md:pt-3">
      <div className="mx-auto grid w-full max-w-[80rem] grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <RevealWrapper>
          <div>
            <div className="flex items-center gap-3">
              <FileCheckIcon className="h-5 w-5 text-[#312d6e]" />

              <p className="text-sm font-medium uppercase tracking-[0.18em] text-[#312d6e] sm:text-base">
                What&apos;s Included
              </p>
            </div>

            <h2 className="mt-6 max-w-[500px] text-4xl font-bold leading-[1.12] tracking-tight text-[#29256d] sm:text-5xl">
              What the $440
              <br />
              consultation fee covers.
            </h2>

            <p className="mt-6 max-w-[540px] text-lg leading-8 text-[#77736f] sm:text-xl sm:leading-9">
              A comprehensive consultation covering your situation, options,
              and recommended next steps.
            </p>
          </div>
        </RevealWrapper>

        <div className="flex flex-col gap-5">
          {inclusions.map((item, index) => (
            <RevealWrapper key={item.number} delay={index * 0.12}>
              <article className="grid min-h-[170px] grid-cols-[70px_1fr] gap-3 rounded-[20px] bg-gradient-to-b from-[#171156] via-[#3c347d] to-[#9187e6] px-7 py-8 text-white shadow-[0_10px_30px_rgba(33,27,99,0.08)] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.015] hover:shadow-[0_18px_40px_rgba(33,27,99,0.22)] sm:grid-cols-[82px_1fr] sm:px-9">
                <div className="pt-1">
                  <span className="text-4xl font-bold leading-none text-[#ff9418] sm:text-[42px]">
                    {item.number}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-semibold leading-tight text-white sm:text-2xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 max-w-[520px] text-base leading-7 text-white/90 sm:text-lg sm:leading-8">
                    {item.description}
                  </p>
                </div>
              </article>
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}