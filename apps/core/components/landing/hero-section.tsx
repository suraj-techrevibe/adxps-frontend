import React from "react";
import Link from "next/link";

import { Button } from "@workspace/ui/components/button";
import ServiceRadar from "@/components/landing/service-radar";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

export function HeroSection() {
  return (
    <section
      id="hero-section"
      className="flex flex-col items-center gap-12 pt-12 pb-16 sm:pb-30"
    >
      <div className="space-y-6 px-6">
        <div className="w-full sm:max-w-xl space-y-4">
          <RevealWrapper animateOnView={false}>
            <h1 className="text-4xl sm:text-5xl font-display font-bold text-center">
              Where Your Jounery Meets The Right Support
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

      <ServiceRadar />
    </section>
  );
}
