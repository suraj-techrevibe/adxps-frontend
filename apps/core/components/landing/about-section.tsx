import React from "react";
import Image from "next/image";

import {
  Marquee,
  MarqueeContent,
  MarqueeItem,
} from "@workspace/ui/components/marquee";
import { Badge } from "@workspace/ui/components/badge";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

import {
  agencyShowcaseOne,
  agencyShowcaseTwo,
} from "@/constants/agency-showcase";
import { aboutStats } from "@/constants/about-stats";

export function AboutSection() {
  return (
    <section id="about-section" className="py-12 space-y-12">
      <div className="px-6 max-w-2xl mx-auto flex flex-col gap-2 items-center text-center">
        <RevealWrapper>
          <Badge variant="outline">What we are?</Badge>
        </RevealWrapper>

        <RevealWrapper>
          <h3 className="font-display text-3xl font-bold">About us</h3>
        </RevealWrapper>

        <RevealWrapper>
          <p className="text-base text-muted-foreground">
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

      <div className="px-6 max-w-[80rem] mx-auto grid grid-cols-1  md:grid-cols-2 gap-6">
        <RevealWrapper className="space-y-2 font-medium">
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
          <p className="font-semibold">
            One community. Many solutions. Life’s journey, made easier—together.
          </p>
        </RevealWrapper>

        <div className="grid grid-cols-2 gap-4 h-min">
          {aboutStats.map((item) => {
            return (
              <RevealWrapper
                key={item.id}
                className="border shadow-xs rounded-xl px-6 py-6 space-y-4"
              >
                <div className="bg-secondary rounded-lg size-12 flex justify-center items-center shrink-0">
                  <item.icon className="size-6" />
                </div>

                <div className="space-y-0.5">
                  <h3 className="font-display font-bold text-3xl">
                    {item.title}
                  </h3>
                  <p className="font-sans text-sm font-medium text-muted-foreground uppercase">
                    {item.subtitle}
                  </p>
                </div>
              </RevealWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}
