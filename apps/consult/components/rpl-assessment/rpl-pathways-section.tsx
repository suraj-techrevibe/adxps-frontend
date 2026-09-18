import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { rplPathways } from "@/constants/rpl";

export function RplPathwaysSection() {
  return (
    <section className="w-full bg-background">
      <div className="mx-auto w-full max-w-[80rem] px-3 pb-0 pt-8 min-[390px]:px-4 sm:px-6 sm:pt-10 md:px-8 md:pt-12 lg:px-10 xl:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-3 flex items-center justify-center gap-2">
            <Image
              src="/images/rpl-simple-steps-icon.png"
              alt=""
              width={20}
              height={20}
              className="h-[18px] w-[18px] object-contain sm:h-5 sm:w-5"
            />

            <span className="text-[11px] font-bold tracking-[0.15em] text-[#2c1f6b] min-[390px]:text-[12px] sm:text-sm sm:tracking-[0.18em]">
              COMMON PATHWAYS
            </span>
          </div>

          <h2 className="text-[29px] font-extrabold leading-[1.12] tracking-tight text-[#241a5e] min-[390px]:text-[32px] sm:text-[36px] md:text-[42px] lg:text-[46px] xl:text-5xl">
            We Provide RPL Service For a Range of Industries
          </h2>

          <p className="mx-auto mt-4 max-w-[760px] text-[14px] leading-6 text-muted-foreground min-[390px]:text-[15px] sm:mt-5 sm:text-[16px] sm:leading-7 md:text-[17px] lg:text-lg lg:leading-relaxed">
            We give you the best opportunities to take your experiences and
            prior learning and turn them into a nationally-recognised
            qualification through the Recognition of Prior Learning (RPL).
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-x-3 gap-y-5 min-[360px]:grid-cols-2 min-[390px]:gap-x-4 min-[390px]:gap-y-6 sm:mt-10 sm:gap-5 md:mt-12 md:gap-6 lg:gap-7 xl:grid-cols-3 xl:gap-x-10 xl:gap-y-10">
          {rplPathways.map((item) => (
            <div
              key={item.id}
              className="flex h-full flex-col"
            >
              <div className="mb-3 flex min-h-[44px] items-center gap-2 min-[390px]:gap-2.5 sm:mb-4 sm:min-h-[52px] sm:gap-3 xl:min-h-0">
                <Image
                  src="/images/rpl-pathway-arrow-icon.png"
                  alt=""
                  width={28}
                  height={28}
                  className="h-5 w-5 shrink-0 object-contain min-[390px]:h-[22px] min-[390px]:w-[22px] sm:h-6 sm:w-6 md:h-7 md:w-7"
                />

                <h3 className="text-[14px] font-extrabold leading-[1.2] text-[#241a5e] min-[390px]:text-[15px] sm:text-[17px] md:text-[18px] xl:text-xl">
                  {item.title}
                </h3>
              </div>

              <div className="group flex h-full min-h-[190px] flex-col rounded-[16px] bg-[#f2f1ec] p-3.5 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(36,26,94,0.12)] min-[390px]:min-h-[200px] min-[390px]:p-4 sm:min-h-[220px] sm:rounded-[18px] sm:p-5 md:min-h-[230px] md:p-6 xl:min-h-0 xl:rounded-2xl">
                <p className="text-[10.5px] leading-[1.55] text-[#5b5a63] min-[390px]:text-[11px] sm:text-[13px] sm:leading-6 md:text-[14px] lg:text-[15px] xl:text-base xl:leading-relaxed">
                  {item.description}
                </p>

                <Link
                  prefetch={false}
                  href={item.ctaHref}
                  className="mt-auto inline-flex w-fit items-center gap-1 pt-4 text-[11px] font-bold text-[#ee8a26] transition-colors duration-300 hover:text-[#d97706] hover:underline min-[390px]:text-[12px] sm:gap-1.5 sm:pt-5 sm:text-[14px] md:text-[15px] xl:mt-4 xl:pt-0 xl:text-base"
                >
                  {item.ctaLabel}

                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 sm:h-4 sm:w-4"
                    strokeWidth={2.5}
                  />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="-mb-3 mt-3 flex justify-center sm:-mb-4 sm:mt-4 md:-mb-5 md:mt-3 xl:-mb-7 xl:-mt-5">
          <Image
            src="/images/rpl-pathways-down-arrow.png"
            alt=""
            width={494}
            height={1342}
            className="h-[115px] w-auto object-contain min-[390px]:h-[125px] sm:h-[150px] md:h-[180px] lg:h-[205px] xl:h-[236px]"
          />
        </div>
      </div>
    </section>
  );
}