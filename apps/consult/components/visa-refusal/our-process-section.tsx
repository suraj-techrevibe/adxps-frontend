import React from "react";
import { IdCard, ClipboardList, ArrowRight } from "lucide-react";

import { processSteps } from "@/constants/visa-refusal";

export function OurProcessSection() {
  return (
    <section className="w-full py-16 md:py-20">
      <div className="mx-auto max-w-[80rem] px-6">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-3 flex items-center justify-center gap-2">
            <IdCard className="size-5 text-[#4a3f9e]" strokeWidth={2} />
            <span className="text-sm font-bold tracking-[0.18em] text-[#4a3f9e]">
              OUR PROCESS
            </span>
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-[#3d3391] md:text-[42px]">
            How we handle a refusal or cancellation
          </h2>
        </div>

        {/* Steps */}
        <div className="mt-16 flex flex-col items-start gap-16 md:flex-row md:items-start md:justify-between md:gap-4">
          {processSteps.map((step, index) => (
            <React.Fragment key={step.id}>
              <div className="flex w-full flex-col items-center text-center md:w-auto">
                <div className="relative">
                  <div className="flex h-40 w-40 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,_#4d40a8,_#241a4f_75%)]">
                    <ClipboardList
                      className="size-16 text-white"
                      strokeWidth={1.5}
                    />
                  </div>
                  <span className="absolute -right-2 -top-2 flex h-11 w-11 items-center justify-center rounded-full bg-[#e0542f] text-xl font-bold text-white shadow-md">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-extrabold text-[#3d3391]">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-[280px] leading-relaxed text-[#9c9ab0]">
                  {step.description}
                </p>
              </div>

              {index < processSteps.length - 1 && (
                <ArrowRight
                  className="mt-20 hidden size-8 shrink-0 text-[#4a3f9e]/50 md:block"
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
