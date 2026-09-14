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
      className="h-5 w-[88px] xl:w-[94px]"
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
    <section className="w-full pb-12 pt-0 sm:pb-16 sm:pt-2 lg:pb-20 lg:pt-3">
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
                  <div className="flex h-[120px] w-[120px] items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,_#4d40a8,_#241a4f_75%)] sm:h-[135px] sm:w-[135px] md:h-[145px] md:w-[145px] lg:h-[150px] lg:w-[150px] xl:h-[160px] xl:w-[160px]">
                    <ClipboardList
                      className="size-12 text-white sm:size-14 lg:size-[58px] xl:size-16"
                      strokeWidth={1.35}
                    />
                  </div>

                  <span className="absolute -right-2 -top-2 flex h-9 w-9 items-center justify-center rounded-full bg-[#ef4937] text-[16px] font-bold text-white shadow-md sm:h-10 sm:w-10 sm:text-lg xl:h-11 xl:w-11 xl:text-xl">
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
                <div className="hidden shrink-0 lg:flex lg:w-[95px] lg:justify-center lg:pt-[125px] xl:w-[110px] xl:pt-[136px]">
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