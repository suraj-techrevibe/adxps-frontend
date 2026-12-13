import React from "react";
import Image from "next/image";

import {
  Marquee,
  MarqueeContent,
  MarqueeItem,
} from "@workspace/ui/components/marquee";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

import {
  agencyShowcaseOne,
  agencyShowcaseTwo,
} from "@/constants/agency-showcase";
import { aboutStats } from "@/constants/about-stats";

export function AboutSection() {
  return (
    <section id="about-section" className="relative overflow-hidden bg-[#faf8ef] py-16 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-0 h-[24%] w-[24%] bg-[#19145d]/8 [clip-path:polygon(0_0,100%_0,0_100%)]" />
        <div className="absolute bottom-0 right-0 h-[34%] w-[34%] bg-[#fb9700]/10 [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
      </div>

      <div className="relative mx-auto max-w-[80rem] space-y-12 px-6">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 text-center">
          <RevealWrapper>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#f9a11b]/20 bg-[#fff7eb] px-5 py-2 text-sm font-semibold text-[#fb9700]">
              What we are?
            </span>
          </RevealWrapper>

          <RevealWrapper>
            <h3 className="font-display text-4xl font-extrabold leading-[0.96] tracking-normal text-[#19145d] sm:text-5xl lg:text-6xl">
              About us
            </h3>
          </RevealWrapper>

          <RevealWrapper>
            <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-xl">
              We are a multi-service solutions provider dedicated to supporting
              your travel, career, financial, and digital needs.
            </p>
          </RevealWrapper>
        </div>

        <div className="space-y-4">
          <RevealWrapper>
            <Marquee
              dir="ltr"
              speed={40}
              pauseOnHover={false}
              pauseOnKeyboard={false}
              aria-label="agency showcase one"
            >
              <MarqueeContent>
                {agencyShowcaseOne.map((item) => (
                  <MarqueeItem key={item.title} asChild>
                    <Image
                      src={item.url}
                      alt={item.title}
                      width={320}
                      height={320}
                      className="w-80 sm:w-96 h-50 sm:h-64 object-cover rounded-2xl pointer-events-none"
                    />
                  </MarqueeItem>
                ))}
              </MarqueeContent>
            </Marquee>
          </RevealWrapper>

          <RevealWrapper>
            <Marquee
              dir="rtl"
              speed={40}
              pauseOnHover={false}
              pauseOnKeyboard={false}
              aria-label="hero showcase two"
            >
              <MarqueeContent>
                {agencyShowcaseTwo.map((item) => (
                  <MarqueeItem key={item.title} asChild>
                    <Image
                      src={item.url}
                      alt={item.title}
                      width={320}
                      height={320}
                      className="w-80 sm:w-96 h-50 sm:h-64 object-cover rounded-2xl"
                    />
                  </MarqueeItem>
                ))}
              </MarqueeContent>
            </Marquee>
          </RevealWrapper>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <RevealWrapper className="space-y-4 font-medium leading-relaxed text-[#19145d]/80 sm:text-lg">
            <p>
              We are AD Express Services — a community‑first agency built to
              support international students and migrants throughout their entire
              journey in Australia.
            </p>
            <p>
              From arriving as an overseas student to building a career, securing
              residency, managing finances, growing a business, and embracing
              digital solutions—we provide practical, reliable support at every
              stage of life.
            </p>
            <p>
              Rooted in the Nepalese community and expanding to serve all Asian
              migrants, we combine professional expertise with genuine care.
              Beyond services, we invest in people through volunteering, guidance,
              and community programs that create real impact—locally and globally.
            </p>
            <p className="font-semibold text-[#19145d]">
              One community. Many solutions. Life&apos;s journey, made easier—together.
            </p>
          </RevealWrapper>

          <div className="grid grid-cols-2 gap-4 h-min">
            {aboutStats.map((item) => {
              return (
                <RevealWrapper
                  key={item.id}
                  className="rounded-[2rem] border border-[#f9a11b]/20 bg-white/70 px-6 py-6 shadow-[0_18px_40px_rgba(25,20,93,0.06)] transition hover:-translate-y-1"
                >
                  <div className="mb-4 flex size-12 items-center justify-center rounded-lg bg-[#fff7eb] text-[#fb9700]">
                    <item.icon className="size-6" />
                  </div>

                  <div className="space-y-0.5">
                    <h3 className="font-display text-3xl font-extrabold text-[#19145d]">
                      {item.title}
                    </h3>
                    <p className="text-sm font-medium uppercase text-[#19145d]/60">
                      {item.subtitle}
                    </p>
                  </div>
                </RevealWrapper>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
