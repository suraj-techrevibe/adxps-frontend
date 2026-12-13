import React from "react";
import Link from "next/link";

import { Button } from "@workspace/ui/components/button";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

export function ContactCta() {
  return (
    <section id="contact-cta" className="relative overflow-hidden bg-transparent px-6 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[80rem]">
        <RevealWrapper className="relative overflow-hidden rounded-[2.5rem] bg-[#fff7eb] px-6 py-14 shadow-[0_18px_40px_rgba(25,20,93,0.06)] sm:px-12 sm:py-16 lg:px-20 lg:py-20">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-0 top-0 h-[40%] w-[40%] bg-[#fb9700]/8 [clip-path:polygon(0_0,100%_0,0_100%)]" />
            <div className="absolute bottom-0 right-0 h-[40%] w-[40%] bg-[#19145d]/8 [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
          </div>

          <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#f9a11b]/20 bg-white/80 px-4 py-1.5 text-xs font-semibold text-[#fb9700]">
              We&apos;re here to help
            </span>

            <h3 className="font-display text-3xl font-extrabold leading-[0.96] tracking-normal text-[#19145d] sm:text-4xl lg:text-5xl">
              Looking for an assistance?
            </h3>

            <p className="max-w-xl text-sm leading-7 text-[#19145d]/70 sm:text-base">
              Whether you&apos;re sending love back home, booking your next
              flight, navigating visa or tax paperwork, or shaping your digital
              presence — we&apos;ve got you covered.
              <br />
              <span className="font-semibold text-[#19145d]">
                One community. Many solutions.
              </span>
            </p>

            <Link href="/contact" prefetch={false}>
              <Button className="h-11 rounded-lg bg-[#19145d] px-6 text-sm text-white shadow-[0_10px_22px_rgba(25,20,93,0.18)] hover:bg-[#241d7a]">
                Let&apos;s connect
              </Button>
            </Link>

            <p className="text-xs text-[#19145d]/50">
              Support available in English & नेपाली (Nepali)
            </p>
          </div>
        </RevealWrapper>
      </div>
    </section>
  );
}
