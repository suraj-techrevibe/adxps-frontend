import React from "react";
import Image from "next/image";

import {
  Marquee,
  MarqueeContent,
  MarqueeItem,
} from "@workspace/ui/components/marquee";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

import { cn } from "@workspace/ui/lib/utils";
import { trustedPartners } from "@/constants/trusted-partners";

export function TrustedPartnerSection() {
  return (
    <section id="trusted-partner-section" className="relative overflow-hidden bg-[#faf8ef] py-16 sm:py-20">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-0 h-[30%] w-[30%] bg-[#19145d]/8 [clip-path:polygon(100%_0,100%_100%,40%_0)]" />
        <div className="absolute bottom-0 left-0 h-[20%] w-[20%] bg-[#fb9700]/10 [clip-path:polygon(0_100%,100%_100%,0_40%)]" />
      </div>

      <div className="relative mx-auto max-w-[80rem] space-y-8 px-6">
        <RevealWrapper>
          <span className="mx-auto flex w-fit items-center gap-2 rounded-full border border-[#f9a11b]/20 bg-[#fff7eb] px-5 py-2 text-sm font-semibold text-[#fb9700]">
            Trusted Partners
          </span>
        </RevealWrapper>

        <RevealWrapper>
          <Marquee
            pauseOnHover={false}
            pauseOnKeyboard={false}
            aria-label="trusted partner showcase"
          >
            <MarqueeContent>
              {trustedPartners.map((item) => (
                <MarqueeItem key={item.id} asChild className="mr-10">
                  <Image
                    unoptimized={true}
                    src={item.imageUrl}
                    alt={item.name}
                    width={96}
                    height={96}
                    className={cn(
                      "object-contain pointer-events-none opacity-60 transition hover:opacity-100",
                      item.className
                    )}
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
