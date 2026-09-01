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
      <div className="mx-auto max-w-[80rem] px-6 py-16 md:py-20">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-3 flex items-center justify-center gap-2">
            <IdCard className="size-5 text-[#2c1f6b]" strokeWidth={2} />
            <span className="text-sm font-bold tracking-[0.18em] text-[#2c1f6b]">
              WHY AUSTRALIA
            </span>
          </div>

          <h2 className="text-4xl font-extrabold tracking-tight text-[#241a5e] md:text-5xl">
            Why Study in Australia?
          </h2>

          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Australia offers world-class education, real work rights, and a
            proven pathway to permanent residency — all while experiencing
            one of the world&apos;s most liveable countries.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {whyAustraliaReasons.map((reason) => (
            <Card
              key={reason.id}
              className={cn(
                "border bg-[#fdf1e0] shadow-sm transition-shadow hover:shadow-md",
                reason.highlighted
                  ? "border-2 border-[#f0954a]"
                  : "border-[#fdf1e0]"
              )}
            >
              <CardContent className="p-8">
                <div className="mb-4 text-4xl leading-none">{reason.icon}</div>
                <h3 className="mb-2 text-2xl font-bold text-[#241a5e]">
                  {reason.title}
                </h3>
                <p className="leading-relaxed text-muted-foreground">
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