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
    <div className="rounded-3xl bg-white p-7 shadow-[0_10px_30px_-8px_rgba(36,26,94,0.18)] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.015] hover:shadow-[0_18px_42px_-10px_rgba(36,26,94,0.28)]">
      <div
        className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${benefit.iconGradient} shadow-sm`}
      >
        <Icon className="size-7 text-white" strokeWidth={2} />
      </div>

      <h3 className="text-xl font-extrabold leading-snug text-[#241a5e]">
        {benefit.title}
      </h3>

      <p className="mt-3 leading-relaxed text-muted-foreground">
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
    <section className="w-full">
      <div className="mx-auto max-w-[80rem] px-6 pb-16 pt-8 md:pb-20 md:pt-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1fr_1.1fr]">
          <div className="flex flex-col gap-6">
            <BenefitCard benefit={savingTime} />
            <BenefitCard benefit={immigration} />
          </div>

          <div className="flex flex-col gap-6 lg:mt-32">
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

            <h2 className="text-4xl font-extrabold leading-tight text-[#241a5e] md:text-[42px]">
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