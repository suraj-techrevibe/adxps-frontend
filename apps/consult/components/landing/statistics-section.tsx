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
          className="relative mx-auto hidden w-full max-w-[1817px] xl:block"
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

        <div className="mx-auto w-full px-3 pb-14 pt-10 min-[390px]:px-4 sm:px-6 sm:pb-16 sm:pt-12 md:px-8 md:pb-20 md:pt-16 lg:px-10 xl:hidden">
          <div className="mx-auto grid w-full max-w-[520px] grid-cols-2 gap-3 min-[390px]:gap-4 md:hidden">
            {statistics.map((item, index) => {
              const Icon = item.icon;
              const isLast = index === statistics.length - 1;

              return (
                <RevealWrapper
                  key={item.id}
                  delay={index * 0.1}
                  className={isLast ? "col-span-2" : ""}
                >
                  {isLast ? (
                    <article className="flex min-h-[118px] items-center justify-center gap-6 rounded-[24px] border border-[#2b2768]/10 bg-white/40 px-5 py-5 text-[#2b2768] shadow-[0_8px_24px_rgba(43,39,104,0.06)] backdrop-blur-[2px]">
                      <div className="flex h-[62px] w-[62px] shrink-0 items-center justify-center rounded-full bg-white/45 p-2.5 min-[390px]:h-[68px] min-[390px]:w-[68px]">
                        <Icon
                          strokeWidth={item.strokeWidth}
                          className="h-full w-full"
                        />
                      </div>

                      <div className="min-w-0">
                        <p className="text-[32px] font-bold leading-none tracking-[-0.8px] min-[390px]:text-[36px]">
                          {item.value}
                        </p>

                        <div className="mt-2">
                          {item.labelLines.map((line) => (
                            <p
                              key={line}
                              className="text-[17px] font-medium leading-[1.15] min-[390px]:text-[18px]"
                            >
                              {line}
                            </p>
                          ))}
                        </div>
                      </div>
                    </article>
                  ) : (
                    <article className="flex min-h-[190px] h-full flex-col items-center justify-center rounded-[24px] border border-[#2b2768]/10 bg-white/40 px-3 py-5 text-center text-[#2b2768] shadow-[0_8px_24px_rgba(43,39,104,0.06)] backdrop-blur-[2px] min-[390px]:min-h-[205px] min-[390px]:px-4">
                      <div className="flex h-[58px] w-[58px] items-center justify-center rounded-full bg-white/45 p-2.5 min-[390px]:h-[64px] min-[390px]:w-[64px]">
                        <Icon
                          strokeWidth={item.strokeWidth}
                          className="h-full w-full"
                        />
                      </div>

                      <p className="mt-4 text-[30px] font-bold leading-none tracking-[-0.8px] min-[390px]:text-[34px]">
                        {item.value}
                      </p>

                      <div className="mt-2">
                        {item.labelLines.map((line) => (
                          <p
                            key={line}
                            className="text-[14px] font-medium leading-[1.15] min-[390px]:text-[15px]"
                          >
                            {line}
                          </p>
                        ))}
                      </div>
                    </article>
                  )}
                </RevealWrapper>
              );
            })}
          </div>

          <div className="mx-auto hidden w-full max-w-[1050px] grid-cols-3 gap-5 md:grid lg:gap-7">
            {statistics.map((item, index) => {
              const Icon = item.icon;

              return (
                <RevealWrapper key={item.id} delay={index * 0.1}>
                  <article className="flex h-full min-h-[250px] flex-col items-center justify-center rounded-[30px] border border-[#2b2768]/10 bg-white/40 px-5 py-7 text-center text-[#2b2768] shadow-[0_10px_28px_rgba(43,39,104,0.06)] backdrop-blur-[2px] transition-transform duration-300 ease-out hover:-translate-y-1.5 lg:min-h-[275px] lg:px-7 lg:py-8">
                    <div className="flex h-[76px] w-[76px] items-center justify-center rounded-full bg-white/45 p-3 lg:h-[86px] lg:w-[86px]">
                      <Icon
                        strokeWidth={item.strokeWidth}
                        className="h-full w-full"
                      />
                    </div>

                    <p className="mt-5 text-[38px] font-bold leading-none tracking-[-0.8px] lg:text-[44px]">
                      {item.value}
                    </p>

                    <div className="mt-3">
                      {item.labelLines.map((line) => (
                        <p
                          key={line}
                          className="text-[18px] font-medium leading-[1.15] lg:text-[21px]"
                        >
                          {line}
                        </p>
                      ))}
                    </div>
                  </article>
                </RevealWrapper>
              );
            })}
          </div>

          <RevealWrapper delay={0.35}>
            <div className="mt-9 flex justify-center sm:mt-11 md:mt-14">
              <Link
                prefetch={false}
                href="/book-appointment"
                className="flex h-[54px] w-full max-w-[300px] items-center justify-center rounded-tl-[54px] rounded-br-[54px] bg-[#ff9418] px-5 text-center text-[16px] font-normal text-white shadow-[0_8px_20px_rgba(255,148,24,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#eb8508] min-[390px]:h-[56px] min-[390px]:max-w-[315px] min-[390px]:text-[17px] sm:h-[62px] sm:max-w-[340px] sm:text-[20px] md:h-[66px] md:max-w-[360px] md:text-[21px]"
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