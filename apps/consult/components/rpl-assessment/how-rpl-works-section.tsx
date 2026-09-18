import React from "react";
import Image from "next/image";

import { rplWorksBenefits, type RplWorksBenefit } from "@/constants/rpl";

function BenefitCard({
  benefit,
}: {
  benefit: (typeof rplWorksBenefits)[number];
}) {
  const Icon = benefit.icon;

  return (
    <div className="group flex h-full flex-col rounded-[16px] bg-white p-3.5 shadow-[0_8px_24px_-8px_rgba(36,26,94,0.16)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_16px_36px_-10px_rgba(36,26,94,0.26)] min-[390px]:rounded-[18px] min-[390px]:p-4 sm:rounded-[22px] sm:p-5 md:p-6 xl:rounded-3xl xl:p-7 xl:shadow-[0_10px_30px_-8px_rgba(36,26,94,0.18)] xl:hover:scale-[1.015] xl:hover:shadow-[0_18px_42px_-10px_rgba(36,26,94,0.28)]">
      <div
        className={`mb-3 flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-gradient-to-br shadow-sm transition-transform duration-300 group-hover:scale-105 min-[390px]:h-11 min-[390px]:w-11 sm:mb-4 sm:h-12 sm:w-12 sm:rounded-[14px] md:h-[52px] md:w-[52px] xl:mb-6 xl:h-14 xl:w-14 xl:rounded-2xl ${benefit.iconGradient}`}
      >
        <Icon
          className="h-5 w-5 text-white min-[390px]:h-[22px] min-[390px]:w-[22px] sm:h-6 sm:w-6 md:h-[26px] md:w-[26px] xl:h-7 xl:w-7"
          strokeWidth={2}
        />
      </div>

      <h3 className="text-[14px] font-extrabold leading-[1.2] text-[#241a5e] min-[390px]:text-[15px] sm:text-[17px] md:text-[19px] xl:text-xl xl:leading-snug">
        {benefit.title}
      </h3>

      <p className="mt-2 text-[10.5px] leading-[1.55] text-muted-foreground min-[390px]:text-[11px] sm:mt-2.5 sm:text-[12.5px] sm:leading-6 md:text-[14px] md:leading-7 xl:mt-3 xl:text-base xl:leading-relaxed">
        {benefit.description}
      </p>
    </div>
  );
}

export function HowRplWorksSection() {
  const [savingTime, careerProspects, immigration, licensing] =
    rplWorksBenefits as [
      RplWorksBenefit,
      RplWorksBenefit,
      RplWorksBenefit,
      RplWorksBenefit,
    ];

  return (
    <section className="w-full bg-background">
      <div className="mx-auto w-full max-w-[80rem] px-3 pb-12 pt-8 min-[390px]:px-4 sm:px-6 sm:pb-16 sm:pt-10 md:px-8 md:pb-20 md:pt-12 lg:px-10 xl:px-6">
        <div className="xl:hidden">
          <div className="mx-auto max-w-[900px]">
            <div className="mb-3 flex items-center gap-2 sm:mb-4">
              <Image
                src="/images/rpl-simple-steps-icon.png"
                alt=""
                width={20}
                height={20}
                className="h-[18px] w-[18px] object-contain sm:h-5 sm:w-5"
              />

              <span className="text-[11px] font-bold tracking-[0.15em] text-[#2c1f6b] min-[390px]:text-[12px] sm:text-sm sm:tracking-[0.18em]">
                HOW RPL WORKS
              </span>
            </div>

            <h2 className="max-w-[760px] text-[29px] font-extrabold leading-[1.12] tracking-tight text-[#241a5e] min-[390px]:text-[32px] sm:text-[36px] md:text-[40px] lg:text-[42px]">
              How Recognition of Prior Learning (RPL) Can Work For You
            </h2>

            <p className="mt-4 max-w-[820px] text-[14px] leading-6 text-muted-foreground min-[390px]:text-[15px] sm:mt-5 sm:text-[16px] sm:leading-7 md:text-[17px] lg:text-[18px]">
              Working with Australian Global Education Consultancy to have
              your skills recognized through RPL can have a wide range of
              benefits for your career and lifestyle. Achieving a nationally
              recognized qualification through AGEC&rsquo;s partner RTOs has
              multiple benefits.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 min-[390px]:gap-4 sm:mt-9 sm:gap-5 md:mt-10 md:gap-6">
            <BenefitCard benefit={savingTime} />
            <BenefitCard benefit={careerProspects} />
            <BenefitCard benefit={immigration} />
            <BenefitCard benefit={licensing} />
          </div>
        </div>

        <div className="hidden xl:grid xl:grid-cols-[1fr_1fr_1.1fr] xl:gap-10">
          <div className="flex flex-col gap-6">
            <BenefitCard benefit={savingTime} />
            <BenefitCard benefit={immigration} />
          </div>

          <div className="mt-32 flex flex-col gap-6">
            <BenefitCard benefit={careerProspects} />
            <BenefitCard benefit={licensing} />
          </div>

          <div>
            <div className="mb-4 flex items-center gap-2">
              <Image
                src="/images/rpl-simple-steps-icon.png"
                alt=""
                width={20}
                height={20}
                className="size-5 object-contain"
              />

              <span className="text-sm font-bold tracking-[0.18em] text-[#2c1f6b]">
                HOW RPL WORKS
              </span>
            </div>

            <h2 className="text-[42px] font-extrabold leading-tight text-[#241a5e]">
              How Recognition of Prior Learning (RPL) Can Work For You
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Working with Australian Global Education Consultancy to have
              your skills recognized through RPL can have a wide range of
              benefits for your career and lifestyle. Achieving a nationally
              recognized qualification through AGEC&rsquo;s partner RTOs has
              multiple benefits.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}