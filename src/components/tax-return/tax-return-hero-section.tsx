import React from "react";
import Link from "next/link";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function TaxReturnHeroSection() {
  return (
    <section
      id="home"
      className="px-6 py-12 flex flex-col lg:flex-row items-center justify-between gap-6 md:gap-12 border-b border-border"
    >
      <div className="flex items-center lg:items-start text-center lg:text-start flex-col gap-6">
        <div className="flex flex-col gap-4 items-center lg:items-start">
          <Badge variant="default" className="text-sm px-3 py-1 rounded-xl">
            Tax Simplified
          </Badge>

          <h1 className="text-4xl sm:text-5xl font-black scroll-m-20 tracking-tight">
            We Crunch Numbers,
            <br className="hidden lg:block" /> So You Don’t Have To
          </h1>

          <p className="text-xl font-medium">
            Get your taxes done right with ease and confidence. We make the
            process smooth from start to finish, ensuring accuracy and the best
            possible refund.
          </p>
        </div>

        <div>
          <Link href="/tax-return/form">
            <Button size="lg">Book an expert</Button>
          </Link>
        </div>
      </div>

      <Image
        src="/images/tax-return/hero/hero.jpeg"
        alt="cover"
        width={480}
        height={480}
        className="w-full max-w-[480px] h-auto rounded-2xl object-cover aspect-square object-center"
      />
    </section>
  );
}
