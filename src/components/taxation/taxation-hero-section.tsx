import React from "react";
import Link from "next/link";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { RevealWrapper } from "@/components/shared/reveal-wrapper";

export function TaxationHeroSection() {
  return (
    <section
      id="home"
      className="px-6 py-12 flex flex-col lg:flex-row items-center justify-between gap-6 md:gap-12 border-b border-border"
    >
      <div className="flex items-center lg:items-start text-center lg:text-start flex-col gap-6">
        <div className="flex flex-col gap-4 items-center lg:items-start">
          <RevealWrapper>
            <h1 className="text-4xl sm:text-5xl font-black scroll-m-20 tracking-tight">
              We Crunch <span className="text-primary">Numbers</span>,
              <br className="hidden lg:block" /> So You Don’t Have To
            </h1>
          </RevealWrapper>

          <RevealWrapper delay={0.5}>
            <p className="text-xl font-medium">
              Get your taxes done right with ease and confidence. We make the
              process smooth from start to finish, ensuring accuracy and the
              best possible refund.
            </p>
          </RevealWrapper>
        </div>

        <RevealWrapper delay={0.75} className="flex items-center gap-2">
          <Link prefetch={false} href="/taxation/file-tax">
            <Button size="lg">File your tax</Button>
          </Link>
          <Link prefetch={false} href="/taxation/book-expert">
            <Button variant="outline" size="lg">
              Get a callback
            </Button>
          </Link>
        </RevealWrapper>
      </div>

      <RevealWrapper className="w-full max-w-[480px] h-auto">
        <Image
          src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNyQ66cGsGaYkIMrH0UfOq3769WdVP2cxmnX8D"
          alt="cover"
          width={480}
          height={480}
          className="rounded-2xl object-cover aspect-square object-center border border-border"
        />
      </RevealWrapper>
    </section>
  );
}
