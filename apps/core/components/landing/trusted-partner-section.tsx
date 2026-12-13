import React from "react";
import Image from "next/image";

import {
  Marquee,
  MarqueeContent,
  MarqueeItem,
} from "@workspace/ui/components/marquee";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";
import { trustedPartners } from "@/constants/trusted-partners";

export function TrustedPartnerSection() {
  return (
    <section id="trusted-partner-section" className="relative overflow-hidden bg-[#fff8ef] px-6 py-14 sm:py-18">
      <div className="mx-auto max-w-[80rem] space-y-8">
        <RevealWrapper className="mx-auto max-w-3xl space-y-3 text-center">
          <span className="inline-flex rounded-full border border-[#f5c18e] bg-white/80 px-4 py-2 text-sm font-bold text-[#d65f1a]">
            Trusted Partners
          </span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#30231c] sm:text-4xl">
            Working together, delivering more.
          </h2>
          <p className="text-sm leading-6 text-[#735c4b] sm:text-base">
            A selection of organisations and brands featured across our service network.
          </p>
        </RevealWrapper>

        <RevealWrapper>
          <Marquee pauseOnHover pauseOnKeyboard={false} aria-label="Trusted partner logos">
            <MarqueeContent>
              {trustedPartners.map((item) => (
                <MarqueeItem key={item.id} className="mr-4">
                  <div className="flex h-20 w-40 items-center justify-center rounded-2xl border border-[#f4d4b5] bg-white/90 px-5 shadow-[0_8px_22px_rgba(116,67,33,0.05)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(116,67,33,0.1)]">
                    <Image
                      unoptimized
                      src={item.imageUrl}
                      alt={item.name}
                      width={150}
                      height={76}
                      className="max-h-12 max-w-full object-contain opacity-80 transition hover:opacity-100"
                    />
                  </div>
                </MarqueeItem>
              ))}
            </MarqueeContent>
          </Marquee>
        </RevealWrapper>
      </div>
    </section>
  );
}
