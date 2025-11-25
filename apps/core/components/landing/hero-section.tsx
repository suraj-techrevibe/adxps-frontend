import React from "react";
import Link from "next/link";
import Image from "next/image";

import {
  Marquee,
  MarqueeContent,
  MarqueeItem,
} from "@workspace/ui/components/marquee";
import { Button } from "@workspace/ui/components/button";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

import {
  agencyShowcaseOne,
  agencyShowcaseTwo,
} from "@/constants/agency-showcase";

export function HeroSection() {
  return (
    <section
      id="hero-section"
      className="flex flex-col items-center gap-12 py-12"
    >
      <div className="space-y-6 px-6">
        <div className="w-full sm:max-w-xl space-y-4">
          <RevealWrapper animateOnView={false}>
            <h1 className="text-4xl sm:text-5xl font-display font-bold text-center">
              Your One-Stop Hub For Global Needs
            </h1>
          </RevealWrapper>

          <RevealWrapper delay={0.5} animateOnView={false}>
            <p className="text-center text-muted-foreground">
              Enjoy a fast and reliable service experience from the moment you
              start. Our focus is on simplifying your process with thoughtful
              support.
            </p>
          </RevealWrapper>
        </div>

        <RevealWrapper
          delay={0.75}
          animateOnView={false}
          className="flex justify-center items-center gap-2 "
        >
          <Button variant="default" asChild>
            <Link href="/#service-section" prefetch={false}>
              Explore now
            </Link>
          </Button>

          <Button variant="outline" asChild>
            <Link href="/contact" prefetch={false}>
              Contact us
            </Link>
          </Button>
        </RevealWrapper>
      </div>

      <div className="space-y-4">
        <RevealWrapper delay={1.25} animateOnView={false}>
          <Marquee
            dir="ltr"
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

        <RevealWrapper delay={1.5} animateOnView={false}>
          <Marquee
            dir="rtl"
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
    </section>
  );
}
