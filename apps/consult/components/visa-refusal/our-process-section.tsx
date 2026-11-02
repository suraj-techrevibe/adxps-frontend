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
      className="h-5 w-[82px] transition-transform duration-300 ease-out hover:translate-x-1 xl:w-[88px]"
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
    <section className="w-full pb-8 pt-2 sm:pb-10 md:pb-12 xl:pb-8 xl:pt-3">
      <div className="mx-auto w-full max-w-[80rem] px-3 min-[390px]:px-4 sm:px-6 md:px-8 lg:px-10 xl:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-3 flex items-center justify-center gap-2">
            <Image
              src="/images/rpl-simple-steps-icon.png"
              alt=""
              width={20}
              height={20}
              className="h-[17px] w-[17px] object-contain min-[390px]:h-[18px] min-[390px]:w-[18px] sm:h-5 sm:w-5"
            />

            <span className="text-[10px] font-bold tracking-[0.14em] text-[#2c1f6b] min-[390px]:text-[11px] sm:text-[13px] sm:tracking-[0.18em]">
              OUR PROCESS
            </span>
          </div>

          <h2 className="text-[28px] font-extrabold leading-[1.1] tracking-tight text-[#241a5e] min-[390px]:text-[30px] sm:text-[34px] md:text-[38px] lg:text-[42px]">
            How we handle a refusal or cancellation
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 min-[390px]:gap-4 sm:mt-10 sm:gap-5 md:mt-11 md:gap-6 xl:mt-12 xl:flex xl:items-start xl:justify-between xl:gap-0">
          {processSteps.map((step, index) => (
            <React.Fragment key={step.id}>
              <article className="group relative flex min-w-0 flex-col items-center overflow-visible rounded-[16px] bg-white px-3 py-5 text-center shadow-[0_8px_24px_-14px_rgba(36,26,94,0.22)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#ff9418]/30 hover:shadow-[0_18px_38px_-12px_rgba(36,26,94,0.24)] min-[390px]:px-4 min-[390px]:py-6 sm:rounded-[20px] sm:px-5 sm:py-7 md:px-6 xl:flex-1 xl:rounded-none xl:bg-transparent xl:px-2 xl:py-0 xl:shadow-none xl:hover:-translate-y-1 xl:hover:shadow-none">
                <div className="relative">
                  <div className="pointer-events-none absolute inset-0 rounded-full bg-[#ff9418]/0 blur-xl transition-all duration-300 group-hover:scale-[1.45] group-hover:bg-[#ff9418]/20" />

                  <div className="relative flex h-[58px] w-[58px] items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,_#4d40a8,_#241a4f_75%)] shadow-[0_8px_18px_rgba(36,26,94,0.18)] ring-0 ring-[#ff9418]/20 transition-all duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-[1.08] group-hover:rotate-[-3deg] group-hover:ring-4 group-hover:shadow-[0_14px_28px_rgba(255,148,24,0.24)] min-[390px]:h-[62px] min-[390px]:w-[62px] sm:h-[70px] sm:w-[70px] md:h-[76px] md:w-[76px] xl:h-[87px] xl:w-[87px]">
                    <ClipboardList
                      className="h-[22px] w-[22px] text-white transition-all duration-300 group-hover:-translate-y-0.5 group-hover:scale-110 min-[390px]:h-[24px] min-[390px]:w-[24px] sm:h-[27px] sm:w-[27px] md:h-[30px] md:w-[30px] xl:h-8 xl:w-8"
                      strokeWidth={1.35}
                    />
                  </div>

                  <span className="absolute -right-1.5 -top-1.5 z-20 flex h-[21px] w-[21px] items-center justify-center rounded-full bg-[#ef4937] text-[9px] font-bold text-white shadow-md transition-all duration-300 ease-out group-hover:-right-2 group-hover:-top-2 group-hover:scale-110 group-hover:bg-[#ff5a43] group-hover:shadow-[0_5px_12px_rgba(239,73,55,0.35)] min-[390px]:h-[22px] min-[390px]:w-[22px] min-[390px]:text-[10px] sm:h-6 sm:w-6 xl:h-[25px] xl:w-[25px] xl:text-[11px]">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-3 break-words text-[14px] font-extrabold leading-[1.3] text-[#241a5e] transition-colors duration-300 group-hover:text-[#e77f0c] min-[390px]:text-[15px] sm:text-[18px] md:text-[20px] xl:text-xl">
                  {step.title}
                </h3>

                <span className="mt-2 block h-[3px] w-0 rounded-full bg-[#ff9418] transition-all duration-300 ease-out group-hover:w-10" />

                <p className="mt-2 w-full max-w-[260px] break-words text-[10.5px] leading-[1.55] text-[#6f6d78] transition-colors duration-300 group-hover:text-[#55515f] min-[390px]:text-[11px] sm:text-[12.5px] sm:leading-5 md:max-w-[300px] md:text-[14px] md:leading-6 lg:text-[15px] xl:mt-2 xl:max-w-[285px] xl:text-base xl:leading-relaxed">
                  {step.description}
                </p>

                <div className="pointer-events-none absolute -bottom-2 left-1/2 h-3 w-[70%] -translate-x-1/2 rounded-full bg-[#ff9418]/0 blur-xl transition-all duration-300 group-hover:bg-[#ff9418]/10 xl:hidden" />
              </article>

              {index < processSteps.length - 1 && (
                <div className="group/arrow hidden shrink-0 xl:flex xl:w-[102px] xl:justify-center xl:pt-[34px]">
                  <div className="transition-transform duration-300 ease-out group-hover/arrow:translate-x-1">
                    <ProcessArrow />
                  </div>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}