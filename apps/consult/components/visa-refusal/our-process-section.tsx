import React from "react";
import Image from "next/image";
import { ClipboardList } from "lucide-react";

import { processSteps } from "@/constants/visa-refusal";

function ProcessArrow() {
  return (
    <svg
      viewBox="0 0 92 20"
      fill="none"
      aria-hidden="true"
      className="h-5 w-[82px] xl:w-[88px]"
    >
      <path
        d="M2 10H85"
        stroke="#332b78"
        strokeWidth="2"
        strokeLinecap="round"
      />

      <path
        d="M78 3L85 10L78 17"
        stroke="#332b78"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function OurProcessSection() {
  return (
    <section className="w-full pb-4 pt-0 sm:pb-6 sm:pt-2 lg:pb-8 lg:pt-3">
      <div className="mx-auto w-full max-w-[80rem] px-4 sm:px-6 md:px-8 lg:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-3 flex items-center justify-center gap-2">
            <Image
              src="/images/rpl-simple-steps-icon.png"
              alt=""
              width={20}
              height={20}
              className="size-[18px] object-contain sm:size-5"
            />

            <span className="text-[11px] font-bold tracking-[0.16em] text-[#2c1f6b] sm:text-sm sm:tracking-[0.18em]">
              OUR PROCESS
            </span>
          </div>

          <h2 className="text-[28px] font-extrabold leading-tight tracking-tight text-[#241a5e] sm:text-[34px] md:text-[38px] lg:text-[42px]">
            How we handle a refusal or cancellation
          </h2>
        </div>

        <div className="mt-9 flex flex-col items-center gap-10 sm:mt-11 sm:grid sm:grid-cols-2 sm:items-start sm:gap-x-8 sm:gap-y-12 lg:mt-12 lg:flex lg:flex-row lg:items-start lg:justify-between lg:gap-0">
          {processSteps.map((step, index) => (
            <React.Fragment key={step.id}>
              <div className="flex w-full min-w-0 flex-col items-center text-center lg:flex-1">
                <div className="relative">
                  <div className="flex h-[69px] w-[69px] items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,_#4d40a8,_#241a4f_75%)] sm:h-[74px] sm:w-[74px] md:h-[78px] md:w-[78px] lg:h-[83px] lg:w-[83px] xl:h-[87px] xl:w-[87px]">
                    <ClipboardList
                      className="size-[25px] text-white sm:size-7 md:size-[31px] lg:size-[31px] xl:size-8"
                      strokeWidth={1.35}
                    />
                  </div>

                  <span className="absolute -right-1.5 -top-1.5 flex h-[23px] w-[23px] items-center justify-center rounded-full bg-[#ef4937] text-[10px] font-bold text-white shadow-md sm:h-6 sm:w-6 sm:text-[10px] lg:h-[25px] lg:w-[25px] lg:text-[11px]">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-3 text-[18px] font-extrabold leading-snug text-[#241a5e] sm:text-xl lg:mt-3">
                  {step.title}
                </h3>

                <p className="mt-1.5 w-full max-w-[280px] text-[14px] leading-6 text-[#6f6d78] sm:text-[15px] sm:leading-relaxed lg:max-w-[250px] xl:max-w-[285px] xl:text-base">
                  {step.description}
                </p>
              </div>

              {index < processSteps.length - 1 && (
                <div className="hidden shrink-0 lg:flex lg:w-[88px] lg:justify-center lg:pt-[32px] xl:w-[102px] xl:pt-[34px]">
                  <ProcessArrow />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}