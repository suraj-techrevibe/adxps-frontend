import React from "react";
import Link from "next/link";

import { Button } from "@workspace/ui/components/button";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

export function CareerCta() {
  return (
    <section id="career-cta" className="px-6 py-12 max-w-[80rem] mx-auto">
      <RevealWrapper className="bg-[#FDEBCE] px-6 py-12 rounded-2xl flex flex-col gap-6 items-center justify-center relative overflow-hidden">
        <div className="max-w-2xl text-center space-y-1">
          <h3 className="font-display font-bold text-2xl sm:text-3xl">
            Want to work with us?
          </h3>
          <p className="text-sm sm:text-base text-muted-foreground">
            Join our passionate team and be part of a company that&apos;s making
            a real difference in connecting communities across Australia.
          </p>
        </div>

        <Link href="/careers" prefetch={false}>
          <Button size="lg" className="cursor-pointer">
            Join now
          </Button>
        </Link>

        {/* <Icons.concentricCricles className="size-64 absolute -left-20 top-28 text-foreground/40" /> */}
        {/* <Icons.concentricCricles className="size-64 absolute -right-20 top-28 -scale-x-100 text-foreground/40" /> */}
      </RevealWrapper>
    </section>
  );
}
