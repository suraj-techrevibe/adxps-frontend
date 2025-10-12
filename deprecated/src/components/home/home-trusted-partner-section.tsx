import React from "react";
import Image from "next/image";

import { RevealWrapper } from "@/components/shared/reveal-wrapper";
import { homeTrustedPartners } from "@/constants/home/home-trusted-partners";
import { cn } from "@/lib/utils";

export function HomeTrustedPartnerSection() {
  return (
    <section
      id="trusted-partners"
      className="px-6 py-12 border-b border-border"
    >
      <div className="grid md:grid-cols-3 gap-1 md:gap-6">
        <RevealWrapper>
          <h3 className="scroll-m-20 text-3xl font-bold tracking-tight">
            Trusted Partners
          </h3>
        </RevealWrapper>

        <div className="md:col-span-2 flex flex-col gap-4 items-start">
          <RevealWrapper>
            <p className="scroll-m-20 text-lg font-medium tracking-tight">
              We&apos;re proud to collaborate with a network of trusted partners
              who share our commitment to quality, reliability, and innovation.
              These partnerships help us deliver exceptional products and
              services while ensuring you get the best value and support.
              Together, we&apos;re building stronger solutions for a better
              experience.
            </p>
          </RevealWrapper>
        </div>
      </div>

      <RevealWrapper>
        <div className="mt-18 mb-6 w-full inline-flex flex-nowrap overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-24px),transparent_100%)] md:[mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-200px),transparent_100%)]">
          <ul className="flex items-center justify-center [&_li]:mx-10 animate-infinite-scroll">
            {homeTrustedPartners.map((partner) => {
              return (
                <li key={partner.id}>
                  <Image
                    unoptimized={true}
                    src={partner.imageUrl}
                    alt={partner.name}
                    width={96}
                    height={96}
                    className={cn(
                      "object-contain pointer-events-none",
                      partner.className
                    )}
                  />
                </li>
              );
            })}
          </ul>
          <ul
            className="flex items-center justify-center [&_li]:mx-10 animate-infinite-scroll"
            aria-hidden="true"
          >
            {homeTrustedPartners.map((partner) => {
              return (
                <li key={partner.id}>
                  <Image
                    unoptimized={true}
                    src={partner.imageUrl}
                    alt={partner.name}
                    width={96}
                    height={96}
                    className={cn(
                      "object-contain pointer-events-none",
                      partner.className
                    )}
                  />
                </li>
              );
            })}
          </ul>
        </div>
      </RevealWrapper>
    </section>
  );
}
