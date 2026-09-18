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

function HelpCard({
  item,
  isWide = false,
}: {
  item: HelpItem;
  isWide?: boolean;
}) {
  const isCentered = item.align === "center";

  return (
    <div
      className={cn(
        "group relative flex h-full min-h-[220px] w-full flex-col justify-center overflow-hidden rounded-[18px] border border-white/20 bg-[#241c66]/78 px-3 py-5 shadow-[0_10px_30px_rgba(8,5,35,0.22)] backdrop-blur-[4px] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-white/35 hover:bg-[#2c2475]/88 hover:shadow-[0_20px_44px_rgba(8,5,35,0.34)] min-[390px]:min-h-[230px] min-[390px]:px-4 sm:min-h-[250px] sm:rounded-[20px] sm:px-5 sm:py-6 md:min-h-[260px] md:px-6 xl:min-h-[184px] xl:px-7 xl:py-7",
        isCentered ? "items-center text-center" : "items-start text-left",
        isWide &&
          "min-[360px]:min-h-[180px] min-[360px]:flex-row min-[360px]:items-center min-[360px]:justify-start min-[360px]:text-left sm:min-h-[200px] xl:min-h-[184px] xl:flex-col xl:justify-center xl:text-center",
      )}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />

      <div
        className={cn(
          "relative z-10 flex w-full flex-col gap-3",
          isCentered ? "items-center" : "items-start",
          isWide &&
            "min-[360px]:flex-row min-[360px]:items-center min-[360px]:gap-5 sm:gap-6 xl:flex-col xl:gap-3.5",
        )}
      >
        {typeof item.icon === "string" ? (
          <span className="shrink-0 text-[28px] leading-none transition-transform duration-300 ease-out group-hover:scale-110 min-[390px]:text-[30px] sm:text-[34px] xl:text-[36px]">
            {item.icon}
          </span>
        ) : (
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] transition-all duration-300 group-hover:bg-white/[0.11] min-[390px]:h-11 min-[390px]:w-11 sm:h-12 sm:w-12 xl:h-11 xl:w-11">
            <item.icon
              className="h-6 w-6 text-white transition-transform duration-300 ease-out group-hover:scale-110 min-[390px]:h-7 min-[390px]:w-7 sm:h-8 sm:w-8"
              strokeWidth={1.8}
            />
          </div>
        )}

        <div
          className={cn(
            "min-w-0",
            isWide &&
              "min-[360px]:flex-1 xl:flex-none",
          )}
        >
          <h3 className="text-[14px] font-extrabold leading-[1.2] text-white min-[390px]:text-[15px] sm:text-[18px] md:text-[19px] xl:text-[20px]">
            {item.title}
          </h3>

          <p className="mt-2 max-w-[340px] text-[11px] leading-[1.55] text-white/78 min-[390px]:text-[11.5px] sm:mt-3 sm:text-[13px] sm:leading-6 md:text-[14px] xl:text-[14px]">
            {item.description}
          </p>
        </div>
      </div>

      <span className="absolute bottom-4 left-4 text-[10px] font-semibold tracking-[0.12em] text-white/20 sm:bottom-5 sm:left-5 sm:text-[11px] xl:hidden">
        0{item.id}
      </span>
    </div>
  );
}

export function HowWeHelpStudents() {
  return (
    <section className="relative w-full overflow-hidden bg-[#1d1759] py-12 sm:py-16 md:py-20 lg:py-20 xl:py-24">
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

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-3 min-[390px]:px-4 sm:px-6 md:px-8 lg:px-10 xl:px-6">
        <div className="grid grid-cols-1 gap-9 sm:gap-10 md:gap-12 xl:grid-cols-[0.68fr_1fr] xl:gap-16">
          <div className="min-w-0 xl:pt-2">
            <div className="mb-4 flex items-center gap-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-full border border-white/30 bg-[#241c66]/24 backdrop-blur-sm">
                <Compass
                  className="size-4 text-white"
                  strokeWidth={1.8}
                />
              </div>

              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.3)] min-[390px]:text-[11px] sm:text-[12px] sm:tracking-[0.18em] md:text-[13px]">
                WHAT WE HELP WITH
              </span>
            </div>

            <h2 className="max-w-[600px] text-[32px] font-extrabold leading-[1.08] tracking-[-0.02em] text-white drop-shadow-[0_3px_12px_rgba(0,0,0,0.35)] min-[390px]:text-[35px] sm:text-[40px] md:text-[46px] lg:text-[48px] xl:max-w-[440px] xl:text-[52px]">
              How We Help
              <br className="hidden xl:block" />
              <span className="xl:hidden"> </span>
              Students
            </h2>

            <p className="mt-4 max-w-[620px] text-[15px] font-medium leading-6 text-[#f4df76] drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)] min-[390px]:text-[16px] sm:mt-5 sm:text-[17px] sm:leading-7 md:text-[18px] xl:mt-6 xl:max-w-[420px] xl:text-[20px] xl:leading-8">
              Our education consultants work closely with students to:
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 min-[390px]:gap-4 sm:gap-5 md:gap-6 xl:gap-[18px]">
            {howWeHelpItems.map((item) => {
              const isLast = item.id === "5";

              return (
                <div
                  key={item.id}
                  className={cn(
                    "h-full",
                    isLast &&
                      "min-[360px]:col-span-2 xl:col-span-2 xl:w-[calc(50%-9px)] xl:justify-self-center",
                  )}
                >
                  <HelpCard
                    item={item}
                    isWide={isLast}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}