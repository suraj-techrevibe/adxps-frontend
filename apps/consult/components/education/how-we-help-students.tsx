import React from "react";
import Image from "next/image";
import { Compass, MessageCircleMore } from "lucide-react";

import { cn } from "@workspace/ui/lib/utils";
import type { LucideIcon } from "lucide-react";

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
        "group relative flex min-h-[170px] w-full flex-col justify-center overflow-hidden rounded-[20px] border border-white/20 bg-[#241c66]/78 px-5 py-6 shadow-[0_10px_30px_rgba(8,5,35,0.22)] backdrop-blur-[4px] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.015] hover:border-white/35 hover:bg-[#2c2475]/88 hover:shadow-[0_20px_44px_rgba(8,5,35,0.34)] sm:min-h-[184px] sm:px-7 sm:py-7",
        isCentered ? "items-center text-center" : "items-start text-left"
      )}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />

      <div
        className={cn(
          "relative z-10 flex w-full flex-col gap-3.5",
          isCentered ? "items-center" : "items-start"
        )}
      >
        {typeof item.icon === "string" ? (
          <span className="text-[32px] leading-none transition-transform duration-300 ease-out group-hover:scale-110 sm:text-[36px]">
            {item.icon}
          </span>
        ) : (
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.06] transition-all duration-300 group-hover:bg-white/[0.11]">
            <item.icon
              className="size-7 text-white transition-transform duration-300 ease-out group-hover:scale-110 sm:size-8"
              strokeWidth={1.8}
            />
          </div>
        )}

        <h3 className="text-[18px] font-extrabold leading-[1.2] text-white sm:text-[20px]">
          {item.title}
        </h3>

        <p className="max-w-[340px] text-[13px] leading-6 text-white/78 sm:text-[14px] sm:leading-6">
          {item.description}
        </p>
      </div>
    </div>
  );
}

export function HowWeHelpStudents() {
  return (
    <section className="relative w-full overflow-hidden bg-[#1d1759] py-14 sm:py-16 md:py-20 lg:py-24">
      <div className="absolute inset-0">
        <Image
          src="/images/how-we-help-students-consultation-final.png"
          alt=""
          fill
          priority
          quality={100}
          sizes="100vw"
          className="object-cover object-center brightness-[0.96] saturate-[0.98] contrast-[1.02]"
        />
      </div>

      <div className="absolute inset-0 bg-[#17124d]/8" />

      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(22,17,73,0.38)_0%,rgba(22,17,73,0.24)_28%,rgba(22,17,73,0.10)_52%,rgba(24,18,78,0.16)_72%,rgba(21,16,69,0.26)_100%)]" />

      <div className="absolute inset-x-0 bottom-0 h-[25%] bg-gradient-to-t from-[#17124d]/18 to-transparent" />

      <svg
        className="pointer-events-none absolute inset-0 z-[1] h-full w-full text-white/[0.035]"
        preserveAspectRatio="none"
        viewBox="0 0 2576 1160"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M760 0 C700 90 820 160 760 260 C700 360 520 380 470 470 C420 560 300 560 200 610 C110 655 40 620 0 560"
          stroke="currentColor"
          strokeWidth="2"
        />

        <path
          d="M1340 720 C1400 780 1300 830 1360 900 C1420 970 1560 950 1620 1010 C1670 1060 1650 1120 1600 1160"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>

      <div className="relative z-10 mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-10 px-5 sm:px-7 md:px-9 lg:grid-cols-[0.68fr_1fr] lg:gap-14 lg:px-6 xl:gap-16">
        <div className="min-w-0 lg:pt-2">
          <div className="mb-4 flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-full border border-white/30 bg-[#241c66]/24 backdrop-blur-sm">
              <Compass
                className="size-4 text-white"
                strokeWidth={1.8}
              />
            </div>

            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.3)] sm:text-[13px]">
              WHAT WE HELP WITH
            </span>
          </div>

          <h2 className="max-w-[440px] text-[38px] font-extrabold leading-[1.08] tracking-[-0.02em] text-white drop-shadow-[0_3px_12px_rgba(0,0,0,0.35)] sm:text-[44px] md:text-[48px] lg:text-[52px]">
            How We Help
            <br />
            Students
          </h2>

          <p className="mt-6 max-w-[420px] text-[17px] font-medium leading-7 text-[#f4df76] drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)] sm:text-[19px] lg:text-[20px] lg:leading-8">
            Our education consultants work closely with students to:
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-[18px]">
          {howWeHelpItems.map((item) => (
            <div
              key={item.id}
              className={cn(
                item.id === "5" &&
                  "sm:col-span-2 sm:w-[calc(50%-9px)] sm:justify-self-center"
              )}
            >
              <HelpCard item={item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}