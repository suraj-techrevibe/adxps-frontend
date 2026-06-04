import React from "react";
import Link from "next/link";

import { Button } from "@workspace/ui/components/button";
import ServiceRadar from "@/components/landing/service-radar";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

export function HeroSection() {
  return (
    <section id="hero-section" className="overflow-x-hidden">
      <div className="max-w-[80rem] mx-auto w-full px-6 flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-8 py-10 lg:min-h-[calc(100vh-4.5rem)]">
        <div className="w-full lg:flex-1 space-y-6 lg:max-w-lg">
          <div className="space-y-4">
            <RevealWrapper animateOnView={false}>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold text-center lg:text-left">
                Where Your Journey Meets The Right Support
              </h1>
            </RevealWrapper>

            <RevealWrapper delay={0.5} animateOnView={false}>
              <p className="text-center lg:text-left text-muted-foreground text-base sm:text-lg">
                Enjoy a fast and reliable service experience from the moment you
                start. Our focus is on simplifying your process with thoughtful
                support.
              </p>
            </RevealWrapper>
          </div>

          <RevealWrapper
            delay={0.75}
            animateOnView={false}
            className="flex justify-center lg:justify-start items-center gap-2"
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

        <div className="w-full lg:flex-1 flex items-center justify-center">
          <ServiceRadar />
        </div>
      </div>
    </section>
  );
}
