import React from "react";
import Image from "next/image";

import {
  Marquee,
  MarqueeContent,
  MarqueeEdge,
  MarqueeItem,
} from "@workspace/ui/components/marquee";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

import { cn } from "@workspace/ui/lib/utils";
import { trustedPartners } from "@/constants/trusted-partners";

export function TrustedPartnerSection() {
  return (
    <section id="trusted-partner-section" className="py-12 space-y-6">
      <RevealWrapper>
        <p className="font-bold text-base text-center">Trusted Partners</p>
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
                    "object-contain pointer-events-none grayscale-100",
                    item.className
                  )}
                />
              </MarqueeItem>
            ))}
          </MarqueeContent>
          <MarqueeEdge side="left" />
          <MarqueeEdge side="right" />
        </Marquee>
      </RevealWrapper>
    </section>
  );
}
