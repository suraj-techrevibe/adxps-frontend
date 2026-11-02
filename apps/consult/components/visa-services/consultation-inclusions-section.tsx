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
    <section className="relative w-full bg-[#fff7e9] px-3 pb-10 pt-2 min-[390px]:px-4 sm:px-6 sm:pb-12 md:px-8 md:pb-16 md:pt-3 lg:px-10 xl:px-6">
      <div className="mx-auto w-full max-w-[80rem]">
        <div className="grid grid-cols-1 gap-9 sm:gap-10 md:gap-12 xl:grid-cols-[0.9fr_1.1fr] xl:gap-20">
          <RevealWrapper>
            <div className="max-w-[720px]">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <FileCheckIcon className="h-[18px] w-[18px] shrink-0 text-[#312d6e] sm:h-5 sm:w-5" />

                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#312d6e] min-[390px]:text-[12px] sm:text-sm sm:tracking-[0.18em] md:text-[15px] xl:text-base">
                  What&apos;s Included
                </p>
              </div>

              <h2 className="mt-5 max-w-[650px] text-[29px] font-bold leading-[1.1] tracking-tight text-[#29256d] min-[390px]:text-[32px] sm:mt-6 sm:text-[38px] md:text-[44px] lg:text-[48px] xl:max-w-[500px] xl:text-5xl">
                What the $440
                <br />
                consultation fee covers.
              </h2>

              <p className="mt-4 max-w-[620px] text-[14px] leading-6 text-[#77736f] min-[390px]:text-[15px] sm:mt-5 sm:text-[16px] sm:leading-7 md:text-[17px] lg:text-[18px] xl:mt-6 xl:max-w-[540px] xl:text-xl xl:leading-9">
                A comprehensive consultation covering your situation, options,
                and recommended next steps.
              </p>
            </div>
          </RevealWrapper>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3 lg:gap-6 xl:flex xl:flex-col xl:gap-5">
            {inclusions.map((item, index) => {
              const isLast = index === inclusions.length - 1;

              return (
                <RevealWrapper
                  key={item.number}
                  delay={index * 0.12}
                  className={`h-full ${
                    isLast
                      ? "md:col-span-2 lg:col-span-1"
                      : ""
                  }`}
                >
                  <article className="group relative flex h-full min-h-[205px] flex-col overflow-hidden rounded-[18px] bg-gradient-to-b from-[#171156] via-[#3c347d] to-[#9187e6] px-5 py-6 text-white shadow-[0_10px_30px_rgba(33,27,99,0.08)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(33,27,99,0.22)] min-[390px]:min-h-[215px] min-[390px]:px-6 sm:min-h-[230px] sm:rounded-[20px] sm:px-7 sm:py-7 md:min-h-[260px] lg:min-h-[300px] lg:px-6 xl:grid xl:min-h-[170px] xl:grid-cols-[82px_1fr] xl:gap-3 xl:px-9 xl:py-8">
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" />

                    <div className="flex items-start justify-between gap-3 xl:block xl:pt-1">
                      <span className="text-[34px] font-bold leading-none text-[#ff9418] min-[390px]:text-[36px] sm:text-[40px] xl:text-[42px]">
                        {item.number}
                      </span>

                      <span className="mt-1 h-[5px] w-[34px] rounded-full bg-[#ff9418]/60 transition-all duration-300 group-hover:w-[48px] xl:hidden" />
                    </div>

                    <div className="mt-5 min-w-0 xl:mt-0">
                      <h3 className="text-[18px] font-semibold leading-[1.2] text-white min-[390px]:text-[19px] sm:text-[21px] md:text-[20px] lg:text-[19px] xl:text-2xl">
                        {item.title}
                      </h3>

                      <p className="mt-3 max-w-[540px] text-[12.5px] leading-[1.65] text-white/90 min-[390px]:text-[13px] sm:text-[14px] sm:leading-7 md:text-[14px] lg:text-[13px] lg:leading-[1.7] xl:text-lg xl:leading-8">
                        {item.description}
                      </p>
                    </div>
                  </article>
                </RevealWrapper>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}