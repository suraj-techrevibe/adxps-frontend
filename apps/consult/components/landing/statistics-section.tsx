import React from "react";
import Link from "next/link";
import {
  BadgeCheckIcon,
  CalendarDaysIcon,
  HandshakeIcon,
} from "lucide-react";

import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

const statistics = [
  {
    id: "registered-agents",
    value: "75+",
    label: "Registered Migration Agents",
    icon: CalendarDaysIcon,
  },
  {
    id: "satisfied-clients",
    value: "681+",
    label: "Client Satisfied",
    icon: HandshakeIcon,
  },
  {
    id: "visa-success",
    value: "High",
    label: "Visa Success Rate",
    icon: BadgeCheckIcon,
  },
];

export function StatisticsSection() {
  return (
    <section
      id="statistics"
      className="relative w-full overflow-hidden bg-[linear-gradient(180deg,#f5bf67_0%,#f8d69d_45%,#fff9ef_100%)]"
    >
      <div className="mx-auto w-full max-w-[96rem] px-6 py-12 md:px-10 md:py-16 xl:px-14">
        {/* Statistics */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          {statistics.map((item, index) => {
            const Icon = item.icon;

            return (
              <RevealWrapper key={item.id} delay={index * 0.15}>
                <div className="flex items-start justify-center gap-5 text-[#2b2768] md:justify-start">
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center sm:h-24 sm:w-24">
                    <Icon
                      strokeWidth={1.7}
                      className="h-16 w-16 sm:h-20 sm:w-20"
                    />
                  </div>

                  <div>
                    <p className="text-4xl font-bold leading-none sm:text-5xl">
                      {item.value}
                    </p>

                    <p className="mt-3 max-w-[220px] text-xl font-medium leading-snug sm:text-2xl">
                      {item.label}
                    </p>
                  </div>
                </div>
              </RevealWrapper>
            );
          })}
        </div>

        {/* Appointment Button */}
        <RevealWrapper delay={0.4}>
          <div className="mt-12 flex justify-center">
            <Link
              prefetch={false}
              href="/book-appointment"
              className="group inline-flex min-h-[62px] min-w-[280px] items-center justify-center rounded-bl-[38px] rounded-tr-[38px] bg-[#ff9418] px-10 py-4 text-lg font-medium text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#eb8508] hover:shadow-lg sm:min-w-[330px] sm:text-xl"
            >
              Book Appointment
            </Link>
          </div>
        </RevealWrapper>
      </div>
    </section>
  );
}