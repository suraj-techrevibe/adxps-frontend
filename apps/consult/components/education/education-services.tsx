import React from "react";
import { IdCard } from "lucide-react";

import { Card, CardContent } from "@workspace/ui/components/card";
import { cn } from "@workspace/ui/lib/utils";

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
      <div className="mx-auto w-full max-w-[80rem] px-4 py-12 sm:px-6 sm:py-16 md:px-8 md:py-20 lg:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-3 flex items-center justify-center gap-2">
            <IdCard
              className="size-4 shrink-0 text-[#2c1f6b] sm:size-5"
              strokeWidth={2}
            />

            <span className="text-[12px] font-bold tracking-[0.15em] text-[#2c1f6b] sm:text-sm sm:tracking-[0.18em]">
              WHY AUSTRALIA
            </span>
          </div>

          <h2 className="text-[30px] font-extrabold leading-[1.12] tracking-tight text-[#241a5e] sm:text-4xl md:text-5xl">
            Why Study in Australia?
          </h2>

          <p className="mx-auto mt-4 max-w-[720px] text-[15px] leading-7 text-muted-foreground sm:mt-5 sm:text-[17px] md:text-lg md:leading-relaxed">
            Australia offers world-class education, real work rights, and a
            proven pathway to permanent residency — all while experiencing one
            of the world&apos;s most liveable countries.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-5 md:mt-12 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {whyAustraliaReasons.map((reason) => (
            <Card
              key={reason.id}
              className={cn(
                "h-full border bg-[#fdf1e0] shadow-sm transition-shadow hover:shadow-md",
                reason.highlighted
                  ? "border-2 border-[#f0954a]"
                  : "border-[#fdf1e0]"
              )}
            >
              <CardContent className="flex h-full flex-col p-5 sm:p-6 lg:p-8">
                <div className="mb-3 text-[34px] leading-none sm:mb-4 sm:text-4xl">
                  {reason.icon}
                </div>

                <h3 className="mb-2 text-[20px] font-bold leading-tight text-[#241a5e] sm:text-[22px] lg:text-2xl">
                  {reason.title}
                </h3>

                <p className="text-[14px] leading-6 text-muted-foreground sm:text-[15px] sm:leading-7 lg:text-base lg:leading-relaxed">
                  {reason.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}