import React from "react";
import { IdCard } from "lucide-react";

import { rplWorksBenefits, type RplWorksBenefit } from "@/constants/rpl";

function BenefitCard({
  benefit,
}: {
  benefit: (typeof rplWorksBenefits)[number];
}) {
  const Icon = benefit.icon;

  return (
    <div className="rounded-3xl bg-white p-7 shadow-[0_10px_30px_-8px_rgba(36,26,94,0.18)]">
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
    rplWorksBenefits as [RplWorksBenefit, RplWorksBenefit, RplWorksBenefit, RplWorksBenefit];

  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-[80rem] px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1fr_1.1fr]">
          {/* Column A */}
          <div className="flex flex-col gap-6">
            <BenefitCard benefit={savingTime} />
            <BenefitCard benefit={immigration} />
          </div>

          {/* Column B — staggered lower */}
          <div className="flex flex-col gap-6 lg:mt-32">
            <BenefitCard benefit={careerProspects} />
            <BenefitCard benefit={licensing} />
          </div>

          {/* Right column — heading + copy */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <IdCard className="size-5 text-[#2c1f6b]" strokeWidth={2} />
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
