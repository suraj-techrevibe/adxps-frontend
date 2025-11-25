import React from "react";
import Link from "next/link";

import { Button } from "@workspace/ui/components/button";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

export function ContactCta() {
  return (
    <section id="contact-cta" className="px-6 py-12 max-w-[80rem] mx-auto">
      <RevealWrapper className="bg-[#FDEBCE] px-6 py-12 rounded-2xl flex flex-col gap-6 items-center justify-center relative overflow-hidden">
        <div className="max-w-2xl text-center space-y-1">
          <h3 className="font-display font-bold text-2xl sm:text-3xl">
            Looking for an assistance?
          </h3>
          <p className="text-sm sm:text-base text-muted-foreground">
            Whether you&apos;re planning, building, or refining, we&apos;re here
            to support you with reliable, human-centered guidance.
          </p>
        </div>

        <Link href="/contact" prefetch={false}>
          <Button size="lg" className="cursor-pointer">
            Let&apos;s talk
          </Button>
        </Link>
      </RevealWrapper>
    </section>
  );
}
