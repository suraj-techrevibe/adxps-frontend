import React from "react";
import { IdCard } from "lucide-react";

import { Card, CardContent } from "@workspace/ui/components/card";

export interface WhyAustraliaReason {
  id: string;
  icon: string;
  title: string;
  description: string;
  highlighted?: boolean;
}

export const whyAustraliaReasons: WhyAustraliaReason[] = [
  {
    id: "1",
    icon: "🎓",
    title: "World-Class Education",
    description:
      "8 Australian universities in the global top 100. Degrees recognised worldwide.",
    highlighted: true,
  },
  {
    id: "2",
    icon: "💼",
    title: "Work Rights Included",
    description:
      "Work up to 48 hours per fortnight during semester. Unlimited during breaks.",
  },
  {
    id: "3",
    icon: "🛂",
    title: "Post-Study Pathways",
    description:
      "The Temporary Graduate (485) visa lets you stay and work after graduation — up to 6 years.",
  },
  {
    id: "4",
    icon: "📈",
    title: "+5 PR Points",
    description:
      "Completing an Australian qualification adds 5 bonus points to your skilled migration score.",
  },
  {
    id: "5",
    icon: "👨‍👩‍👧",
    title: "Bring Your Family",
    description:
      "Eligible students can bring partners and dependent children — with work and study rights.",
  },
  {
    id: "6",
    icon: "🏥",
    title: "Healthcare Covered",
    description:
      "Overseas Student Health Cover (OSHC) ensures access to medical care.",
  },
];

export function WhyAustralia() {
  return (
    <section className="w-full bg-background">
      <div className="mx-auto w-full max-w-[80rem] px-3 pb-12 pt-6 min-[390px]:px-4 sm:px-6 sm:pb-16 sm:pt-8 md:px-8 md:pb-20 md:pt-10 lg:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-3 flex items-center justify-center gap-2">
            <IdCard
              className="size-4 shrink-0 text-[#2c1f6b] sm:size-5"
              strokeWidth={2}
            />

            <span className="text-[11px] font-bold tracking-[0.14em] text-[#2c1f6b] min-[390px]:text-[12px] sm:text-sm sm:tracking-[0.18em]">
              WHY AUSTRALIA
            </span>
          </div>

          <h2 className="text-[28px] font-extrabold leading-[1.1] tracking-tight text-[#241a5e] min-[390px]:text-[30px] sm:text-4xl md:text-[42px] lg:text-5xl">
            Why Study in Australia?
          </h2>

          <p className="mx-auto mt-4 max-w-[720px] text-[14px] leading-6 text-muted-foreground min-[390px]:text-[15px] sm:mt-5 sm:text-[16px] sm:leading-7 md:text-[17px] lg:text-lg lg:leading-relaxed">
            Australia offers world-class education, real work rights, and a
            proven pathway to permanent residency — all while experiencing one
            of the world&apos;s most liveable countries.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 min-[390px]:gap-4 sm:mt-10 sm:gap-5 md:mt-12 md:gap-6 lg:grid-cols-3">
          {whyAustraliaReasons.map((reason) => (
            <Card
              key={reason.id}
              className={`group h-full overflow-hidden border-2 bg-[#fdf1e0] shadow-sm transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-[#f0954a] hover:shadow-md ${
                reason.highlighted
                  ? "border-[#f0a261]/55"
                  : "border-[#fdf1e0]"
              }`}
            >
              <CardContent className="flex h-full min-h-[240px] flex-col p-4 min-[390px]:min-h-[250px] min-[390px]:p-4 sm:min-h-[270px] sm:p-5 md:min-h-[280px] md:p-6 lg:min-h-[300px] lg:p-8">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[14px] bg-white/55 text-[26px] leading-none shadow-[0_4px_12px_rgba(36,26,94,0.04)] min-[390px]:h-[52px] min-[390px]:w-[52px] min-[390px]:text-[28px] sm:h-[58px] sm:w-[58px] sm:rounded-[16px] sm:text-[32px] lg:h-[62px] lg:w-[62px] lg:text-[36px]">
                    {reason.icon}
                  </div>

                  <span className="text-[10px] font-bold tracking-[0.12em] text-[#241a5e]/25 sm:text-[11px]">
                    0{reason.id}
                  </span>
                </div>

                <h3 className="mt-4 text-[15px] font-bold leading-[1.2] text-[#241a5e] min-[390px]:text-[16px] sm:mt-5 sm:text-[19px] md:text-[20px] lg:text-2xl">
                  {reason.title}
                </h3>

                <p className="mt-3 text-[11.5px] leading-[1.55] text-muted-foreground min-[390px]:text-[12px] sm:text-[14px] sm:leading-6 md:text-[15px] lg:text-base lg:leading-relaxed">
                  {reason.description}
                </p>

                <div className="mt-auto pt-5">
                  <span className="block h-[4px] w-[34px] rounded-full bg-[#f0954a]/70 transition-all duration-300 group-hover:w-[52px]" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}