import React from "react";
import Link from "next/link";
import {
  BadgeCheckIcon,
  CalendarDaysIcon,
  HandshakeIcon,
} from "lucide-react";

import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

const unit = (value: number) => `${value / 18.17}cqw`;

const statistics = [
  {
    id: "registered-agents",
    value: "75+",
    labelLines: ["Registered", "Migration Agents"],
    icon: CalendarDaysIcon,
    left: 208,
    top: 72,
    iconWidth: 99,
    iconHeight: 99,
    gap: 40,
    strokeWidth: 1.55,
  },
  {
    id: "satisfied-clients",
    value: "681+",
    labelLines: ["Client Satisfied"],
    icon: HandshakeIcon,
    left: 693,
    top: 72,
    iconWidth: 124,
    iconHeight: 100,
    gap: 41,
    strokeWidth: 1.75,
  },
  {
    id: "visa-success",
    value: "High",
    labelLines: ["Visa Success", "Rate"],
    icon: BadgeCheckIcon,
    left: 1212,
    top: 76,
    iconWidth: 84,
    iconHeight: 88,
    gap: 49,
    strokeWidth: 1.35,
  },
];

export function StatisticsSection() {
  return (
    <section
      id="statistics"
      className="relative z-[100] isolate w-full overflow-visible before:pointer-events-none before:absolute before:-top-[32px] before:left-0 before:right-0 before:z-[99] before:h-[34px] before:bg-[linear-gradient(90deg,#f5cd89_0%,#f5ce8e_52%,#f6d298_100%)] before:content-['']"
    >
      <div className="relative w-full overflow-hidden bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.9)_100%),linear-gradient(90deg,#f5cd89_0%,#f5ce8e_52%,#f6d298_100%)]">
        <div
          className="relative mx-auto hidden w-full max-w-[1817px] lg:block"
          style={{
            containerType: "inline-size",
            aspectRatio: "1817 / 397",
          }}
        >
          {statistics.map((item, index) => {
            const Icon = item.icon;

            return (
              <RevealWrapper
                key={item.id}
                delay={index * 0.12}
                className="absolute"
                style={{
                  left: unit(item.left),
                  top: unit(item.top),
                }}
              >
                <div className="flex items-start text-[#2b2768]">
                  <div
                    className="flex shrink-0 items-start justify-center"
                    style={{
                      width: unit(item.iconWidth),
                      height: unit(item.iconHeight),
                    }}
                  >
                    <Icon
                      strokeWidth={item.strokeWidth}
                      style={{
                        width: "100%",
                        height: "100%",
                      }}
                    />
                  </div>

                  <div
                    style={{
                      marginLeft: unit(item.gap),
                      paddingTop: unit(5),
                    }}
                  >
                    <p
                      className="font-bold leading-none tracking-[-0.8px]"
                      style={{
                        fontSize: unit(46),
                      }}
                    >
                      {item.value}
                    </p>

                    <div
                      style={{
                        marginTop: unit(18),
                      }}
                    >
                      {item.labelLines.map((line) => (
                        <p
                          key={line}
                          className="whitespace-nowrap font-medium tracking-[-0.35px]"
                          style={{
                            fontSize: unit(30),
                            lineHeight: 1.08,
                          }}
                        >
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </RevealWrapper>
            );
          })}

          <RevealWrapper
            delay={0.36}
            className="absolute"
            style={{
              left: unit(732),
              top: unit(248),
            }}
          >
            <Link
              prefetch={false}
              href="/book-appointment"
              className="flex items-center justify-center bg-[#ff9418] font-normal leading-none text-white transition-colors duration-300 hover:bg-[#eb8508]"
              style={{
                width: unit(351),
                height: unit(71),
                borderTopLeftRadius: unit(72),
                borderBottomRightRadius: unit(72),
                fontSize: unit(27),
              }}
            >
              Book Appointment
            </Link>
          </RevealWrapper>
        </div>

        <div className="mx-auto w-full max-w-[820px] px-4 pb-14 pt-12 sm:px-6 sm:pb-16 sm:pt-14 md:px-8 lg:hidden">
          <div className="grid grid-cols-1 gap-8 sm:gap-10 md:grid-cols-3 md:gap-5">
            {statistics.map((item, index) => {
              const Icon = item.icon;

              return (
                <RevealWrapper key={item.id} delay={index * 0.1}>
                  <div className="flex items-start gap-4 text-[#2b2768] sm:gap-6 md:flex-col md:items-center md:gap-4 md:text-center">
                    <div className="flex h-[68px] w-[68px] shrink-0 items-center justify-center sm:h-[82px] sm:w-[82px] md:h-[72px] md:w-[72px]">
                      <Icon
                        strokeWidth={item.strokeWidth}
                        className="h-full w-full"
                      />
                    </div>

                    <div className="min-w-0 pt-1 md:pt-0">
                      <p className="text-[36px] font-bold leading-none tracking-[-0.8px] sm:text-[42px] md:text-[36px]">
                        {item.value}
                      </p>

                      <div className="mt-2 sm:mt-3 md:mt-2">
                        {item.labelLines.map((line) => (
                          <p
                            key={line}
                            className="text-[20px] font-medium leading-[1.1] text-[#2b2768] sm:text-[24px] md:text-[18px]"
                          >
                            {line}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </RevealWrapper>
              );
            })}
          </div>

          <RevealWrapper delay={0.35}>
            <div className="mt-12 flex justify-center sm:mt-14">
              <Link
                prefetch={false}
                href="/book-appointment"
                className="flex h-[58px] w-full max-w-[320px] items-center justify-center rounded-tl-[58px] rounded-br-[58px] bg-[#ff9418] px-5 text-center text-[18px] font-normal text-white transition-colors duration-300 hover:bg-[#eb8508] sm:h-[66px] sm:rounded-tl-[66px] sm:rounded-br-[66px] sm:text-[22px]"
              >
                Book Appointment
              </Link>
            </div>
          </RevealWrapper>
        </div>
      </div>
    </section>
  );
}