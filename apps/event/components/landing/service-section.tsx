
import React from "react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@workspace/ui/components/button";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";
import { serviceDetailSection } from "@/constants/service-section";
import { OrganiserPortalLink } from "@/components/shared/organiser-portal-link";

export function ServicesSection() {
  return (
    <section
      id="plan-events"
      className="relative w-full overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <Image
          src={serviceDetailSection.backgroundImage}
          alt="Services background"
          unoptimized
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-[#1e2a6e]/80" />
      </div>

      <div className="relative z-10 w-full max-w-[80rem] mx-auto px-6 py-6 sm:py-10 lg:py-12">
        <div className="max-w-3xl mx-auto flex flex-col gap-6">
          <RevealWrapper>
            <p className="text-xs font-medium text-white/70 uppercase tracking-widest">
              {serviceDetailSection.label}
            </p>
          </RevealWrapper>

          <RevealWrapper>
            <h2 className="scroll-m-20 text-3xl md:text-4xl font-serif font-normal text-white leading-tight">
              {serviceDetailSection.heading}
            </h2>
          </RevealWrapper>

          <RevealWrapper>
            <p className="text-base text-white/80 leading-relaxed">
              {serviceDetailSection.description}
            </p>
          </RevealWrapper>

          <RevealWrapper>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-white leading-[1.2]">
              {serviceDetailSection.whatWeOffer.heading}
            </h2>
          </RevealWrapper>

          <RevealWrapper>
            <ul className="flex flex-col gap-2 mt-2">
              {serviceDetailSection.whatWeOffer.items.map(
                (feature, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2 text-sm text-white/80"
                  >
                    <span className="mt-1 text-white/50">•</span>
                    <span>{feature}</span>
                  </li>
                )
              )}
            </ul>
          </RevealWrapper>

          <RevealWrapper>
            <div className="flex flex-col gap-4">
              <h3 className="text-lg sm:text-xl font-serif text-white">
                {serviceDetailSection.communitySupport.heading}
              </h3>

              <p className="text-sm text-white/70 leading-relaxed">
                {serviceDetailSection.communitySupport.description}
              </p>

              <ul className="flex flex-col gap-3 mt-2">
                {serviceDetailSection.communitySupport.items.map(
                  (item, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2 text-sm text-white/80"
                    >
                      <span className="mt-1 text-white/50">•</span>
                      <span>
                        <span className="font-semibold text-white">
                          {item.label}
                        </span>
                        {": "}
                        {item.description}
                      </span>
                    </li>
                  )
                )}
              </ul>
            </div>
          </RevealWrapper>

          <RevealWrapper>
            <div className="mt-2 rounded-xl border border-white/20 bg-white/[0.06] p-5 sm:p-6">
              <div className="flex flex-col gap-5">
                <div className="space-y-2">
                  <h3 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
                    Ready to host an event?
                  </h3>

                  <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                    Register your event or manage your existing listings.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                  <Button
                    asChild
                    className="h-11 w-full sm:w-auto bg-[#f5a623] hover:bg-[#e09610] text-[#172554] hover:text-[#172554] font-semibold text-sm px-6 rounded-lg shadow-none transition-colors"
                  >
                    <Link
                      prefetch={false}
                      href={serviceDetailSection.cta.href}
                    >
                      Register Your Event
                    </Link>
                  </Button>

                  <OrganiserPortalLink
                    className="inline-flex h-11 w-full sm:w-auto items-center justify-center rounded-lg border border-white/35 bg-white/10 px-6 text-sm font-semibold text-white transition-colors hover:border-[#f5a623] hover:bg-white/15 hover:text-[#ffd27a]"
                  >
                    Organiser Portal
                  </OrganiserPortalLink>
                </div>
              </div>
            </div>
          </RevealWrapper>
        </div>
      </div>
    </section>
  );
}
