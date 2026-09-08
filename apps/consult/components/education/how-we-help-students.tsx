import React from "react";
import { Compass } from "lucide-react";

import { cn } from "@workspace/ui/lib/utils";
import type { LucideIcon } from "lucide-react";
import { MessageCircleMore } from "lucide-react";

export interface HelpItem {
  id: string;
  icon: LucideIcon | string;
  title: string;
  description: string;
  align: "left" | "center";
  size?: "default" | "large";
}

export const howWeHelpItems: HelpItem[] = [
  {
    id: "1",
    icon: MessageCircleMore,
    title: "Identify Suitable Options",
    description: "Identify Suitable Courses And Institutions",
    align: "left",
  },
  {
    id: "2",
    icon: MessageCircleMore,
    title: "Understand Requirements",
    description: "Understand Admission Requirements",
    align: "left",
  },
  {
    id: "3",
    icon: "📚",
    title: "Prepare Applications",
    description: "Prepare And Submit Applications",
    align: "center",
    size: "large",
  },
  {
    id: "4",
    icon: MessageCircleMore,
    title: "Offer And Enrolment Support",
    description: "Assist With Offer Letter And Enrolment Processes",
    align: "center",
  },
  {
    id: "5",
    icon: MessageCircleMore,
    title: "Progression Planning",
    description: "Explore Career And Study Progression Opportunities",
    align: "center",
  },
];

function HelpCard({ item }: { item: HelpItem }) {
  const isCentered = item.align === "center";

  return (
    <div
      className={cn(
        "relative flex min-h-[160px] flex-col justify-center rounded-2xl border border-white/20 bg-[#241c66] px-5 py-6 shadow-[0_8px_32px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-md sm:min-h-[174px] sm:px-6 sm:py-7 lg:px-7",
        isCentered ? "items-center text-center" : "items-start text-left"
      )}
    >
      <div
        className={cn(
          "flex w-full flex-col gap-3 sm:gap-4",
          isCentered ? "items-center" : "items-start"
        )}
      >
        {typeof item.icon === "string" ? (
          <span className="text-[32px] leading-none sm:text-4xl">
            {item.icon}
          </span>
        ) : (
          <item.icon
            className="size-8 text-white sm:size-9"
            strokeWidth={1.75}
          />
        )}

        <h3 className="text-[18px] font-extrabold leading-tight text-white sm:text-xl">
          {item.title}
        </h3>

        <p className="text-[13px] leading-6 text-white/70 sm:text-sm sm:leading-relaxed">
          {item.description}
        </p>
      </div>
    </div>
  );
}

export function HowWeHelpStudents() {
  return (
    <section className="relative w-full overflow-hidden bg-[#241c66] py-12 sm:py-16 md:py-20 lg:py-24">
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full text-white/10"
        preserveAspectRatio="none"
        viewBox="0 0 2576 1160"
        fill="none"
      >
        <path
          d="M760 0 C 700 90, 820 160, 760 260 C 700 360, 520 380, 470 470 C 420 560, 300 560, 200 610 C 110 655, 40 620, 0 560"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M1340 720 C 1400 780, 1300 830, 1360 900 C 1420 970, 1560 950, 1620 1010 C 1670 1060, 1650 1120, 1600 1160"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>

      <div className="relative mx-auto grid w-full max-w-[80rem] grid-cols-1 gap-9 px-4 sm:gap-10 sm:px-6 md:px-8 lg:grid-cols-[0.62fr_1fr] lg:gap-12 lg:px-6">
        <div className="min-w-0">
          <div className="mb-3 flex items-center gap-2 sm:mb-4">
            <Compass
              className="size-4 shrink-0 text-white sm:size-5"
              strokeWidth={1.75}
            />

            <span className="text-[11px] font-semibold tracking-[0.14em] text-white sm:text-sm sm:tracking-[0.18em]">
              WHAT WE HELP WITH
            </span>
          </div>

          <h2 className="text-[30px] font-extrabold leading-[1.12] text-white sm:text-[36px] md:text-[40px] lg:text-[46px] lg:leading-tight">
            How We Help Students
          </h2>

          <p className="mt-4 max-w-sm text-[16px] leading-6 text-[#a3a17e] sm:text-[18px] sm:leading-7 lg:text-xl lg:leading-snug">
            Our education consultants work closely with students to:
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {howWeHelpItems.map((item) => (
            <HelpCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}