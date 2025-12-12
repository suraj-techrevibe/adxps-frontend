import React from "react";
import Link from "next/link";
import Image from "next/image";

import { Button } from "@workspace/ui/components/button";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

export function HeroSection() {
  return (
    <section
      id="home"
      className="px-6 py-12 md:py-24 flex flex-col lg:flex-row items-center justify-between gap-6 md:gap-12 border-b border-border"
    >
      <div className="flex items-center lg:items-start text-center lg:text-start flex-col gap-6">
        <div className="flex flex-col gap-4 items-center lg:items-start">
          <RevealWrapper>
            <h1 className="text-4xl sm:text-5xl font-black scroll-m-20 tracking-tight max-w-2xl">
              Your Trusted Partner in Academic and Career Success
            </h1>
          </RevealWrapper>

          <RevealWrapper delay={0.5}>
            <p className="text-xl font-medium">
              From university applications to visa advice and test prep, we
              offer complete consultancy services to help you take the next step
              in your academic or professional journey.
            </p>
          </RevealWrapper>
        </div>

        <RevealWrapper delay={0.75} className="flex items-center gap-2">
          <Link prefetch={false} href="/book-appointment">
            <Button size="lg">Book appointment</Button>
          </Link>
          <Link prefetch={false} href="/contact">
            <Button variant="outline" size="lg">
              Contact us
            </Button>
          </Link>
        </RevealWrapper>
      </div>

      <RevealWrapper className="w-full max-w-[480px] h-auto place-self-center lg:place-self-end">
        <Image
          src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNUhvtpp39o8nODisd7qVCEgPp4SNQFMheZ6Rw"
          alt="cover"
          width={480}
          height={480}
          className="object-cover object-center"
        />
      </RevealWrapper>
    </section>
  );
}
