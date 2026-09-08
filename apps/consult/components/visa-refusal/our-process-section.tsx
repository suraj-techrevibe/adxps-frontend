import React from "react";
import { IdCard, ClipboardList, ArrowRight } from "lucide-react";

import { processSteps } from "@/constants/visa-refusal";

export function OurProcessSection() {
  return (
    <section className="w-full py-12 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-[80rem] px-4 sm:px-6 md:px-8 lg:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-3 flex items-center justify-center gap-2">
            <IdCard
              className="size-[18px] text-[#4a3f9e] sm:size-5"
              strokeWidth={2}
            />

            <span className="text-[11px] font-bold tracking-[0.16em] text-[#4a3f9e] sm:text-sm sm:tracking-[0.18em]">
              OUR PROCESS
            </span>
          </div>

          <h2 className="text-[28px] font-extrabold leading-tight tracking-tight text-[#3d3391] sm:text-[34px] md:text-[38px] lg:text-[42px]">
            How we handle a refusal or cancellation
          </h2>
        </div>

        <div className="mt-10 flex flex-col items-center gap-10 sm:mt-12 sm:grid sm:grid-cols-2 sm:items-start sm:gap-x-8 sm:gap-y-12 lg:mt-16 lg:flex lg:flex-row lg:items-start lg:justify-between lg:gap-3">
          {processSteps.map((step, index) => (
            <React.Fragment key={step.id}>
              <div className="flex w-full min-w-0 flex-col items-center text-center lg:flex-1">
                <div className="relative">
                  <div className="flex h-[120px] w-[120px] items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,_#4d40a8,_#241a4f_75%)] sm:h-[135px] sm:w-[135px] md:h-[145px] md:w-[145px] xl:h-40 xl:w-40">
                    <ClipboardList
                      className="size-12 text-white sm:size-14 xl:size-16"
                      strokeWidth={1.5}
                    />
                  </div>

                  <span className="absolute -right-2 -top-2 flex h-9 w-9 items-center justify-center rounded-full bg-[#e0542f] text-[16px] font-bold text-white shadow-md sm:h-10 sm:w-10 sm:text-lg xl:h-11 xl:w-11 xl:text-xl">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-5 text-[18px] font-extrabold leading-snug text-[#3d3391] sm:mt-6 sm:text-xl">
                  {step.title}
                </h3>

                <p className="mt-2 w-full max-w-[280px] text-[14px] leading-6 text-[#9c9ab0] sm:text-[15px] sm:leading-relaxed lg:max-w-[230px] xl:max-w-[280px] xl:text-base">
                  {step.description}
                </p>
              </div>

              {index < processSteps.length - 1 && (
                <ArrowRight
                  className="mt-[70px] hidden h-7 w-7 shrink-0 text-[#4a3f9e]/50 lg:block xl:mt-20 xl:h-8 xl:w-8"
                  strokeWidth={1.5}
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}