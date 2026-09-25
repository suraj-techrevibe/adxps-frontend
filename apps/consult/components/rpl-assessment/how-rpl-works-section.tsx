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
    <div className="group relative flex h-full flex-col overflow-hidden rounded-[16px] border border-[#241a5e]/[0.06] bg-white p-3.5 shadow-[0_8px_24px_-8px_rgba(36,26,94,0.16)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#ff9418]/20 hover:shadow-[0_18px_40px_-12px_rgba(36,26,94,0.24)] min-[390px]:rounded-[18px] min-[390px]:p-4 sm:rounded-[22px] sm:p-5 md:p-6 xl:rounded-[28px] xl:p-7">
      <div className="pointer-events-none absolute -right-16 -top-16 h-32 w-32 rounded-full bg-[#ff9418]/0 blur-3xl transition-all duration-500 group-hover:bg-[#ff9418]/10" />

      <div className="absolute left-7 right-7 top-0 h-[3px] origin-left scale-x-0 rounded-full bg-gradient-to-r from-[#ff9418] via-[#8b5cf6] to-[#241a5e] transition-transform duration-500 ease-out group-hover:scale-x-100" />

      <div
        className={`relative z-10 mb-3 flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-gradient-to-br shadow-sm transition-all duration-300 group-hover:-rotate-3 group-hover:scale-110 min-[390px]:h-11 min-[390px]:w-11 sm:mb-4 sm:h-12 sm:w-12 sm:rounded-[14px] md:h-[52px] md:w-[52px] xl:mb-6 xl:h-14 xl:w-14 xl:rounded-2xl ${benefit.iconGradient}`}
      >
        <Icon
          className="h-5 w-5 text-white min-[390px]:h-[22px] min-[390px]:w-[22px] sm:h-6 sm:w-6 md:h-[26px] md:w-[26px] xl:h-7 xl:w-7"
          strokeWidth={2}
        />
      </div>

      <h3 className="relative z-10 text-[14px] font-extrabold leading-[1.2] text-[#241a5e] min-[390px]:text-[15px] sm:text-[17px] md:text-[19px] xl:text-xl xl:leading-snug">
        {benefit.title}
      </h3>

      <p className="relative z-10 mt-2 text-[10.5px] leading-[1.55] text-muted-foreground min-[390px]:text-[11px] sm:mt-2.5 sm:text-[12.5px] sm:leading-6 md:text-[14px] md:leading-7 xl:mt-3 xl:text-base xl:leading-relaxed">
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
              Working with Australian Global Education Consultancy to have your
              skills recognized through RPL can have a wide range of benefits
              for your career and lifestyle. Achieving a nationally recognized
              qualification through AGEC&rsquo;s partner RTOs has multiple
              benefits.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 min-[390px]:gap-4 sm:mt-9 sm:gap-5 md:mt-10 md:gap-6">
            <BenefitCard benefit={savingTime} />
            <BenefitCard benefit={careerProspects} />
            <BenefitCard benefit={immigration} />
            <BenefitCard benefit={licensing} />
          </div>
        </div>

        <div className="hidden xl:grid xl:grid-cols-[1.9fr_1.1fr] xl:items-start xl:gap-12">
          <div className="relative">
            <div className="pointer-events-none absolute left-[38%] top-[23%] h-[180px] w-[180px] rounded-full bg-[#ff9418]/[0.05] blur-[55px]" />

            <div className="pointer-events-none absolute bottom-[14%] right-[20%] h-[190px] w-[190px] rounded-full bg-[#7358f7]/[0.06] blur-[60px]" />

            <div className="relative grid grid-cols-2 grid-rows-[330px_330px] gap-x-7 gap-y-7">
              <div className="h-[330px] w-full">
                <BenefitCard benefit={savingTime} />
              </div>

              <div className="h-[290px] w-[90%] self-start justify-self-end">
                <BenefitCard benefit={careerProspects} />
              </div>

              <div className="h-[290px] w-[90%] self-end justify-self-start">
                <BenefitCard benefit={immigration} />
              </div>

              <div className="h-[330px] w-full">
                <BenefitCard benefit={licensing} />
              </div>
            </div>
          </div>

          <div className="pt-1">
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

            <h2 className="text-[42px] font-extrabold leading-[1.15] text-[#241a5e]">
              How Recognition of Prior Learning (RPL) Can Work For You
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Working with Australian Global Education Consultancy to have your
              skills recognized through RPL can have a wide range of benefits
              for your career and lifestyle. Achieving a nationally recognized
              qualification through AGEC&rsquo;s partner RTOs has multiple
              benefits.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}