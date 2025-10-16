import React from "react";
import Link from "next/link";
import Image from "next/image";
import { EarthIcon, FileX2Icon, GlobeIcon } from "lucide-react";

import { Button } from "@workspace/ui/components/button";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

export function InsuranceSection() {
  return (
    <section
      id="health-insurance"
      className="px-6 py-12 border-b border-border grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12"
    >
      <div className="space-y-4">
        <div className="flex flex-col gap-1">
          <RevealWrapper>
            <h2 className="scroll-m-20 text-3xl font-bold tracking-tight">
              Travelers health insurance for worldwide travel
            </h2>
          </RevealWrapper>
          <RevealWrapper>
            <p className="text-muted-foreground">
              Comprehensive worldwide travel health insurance, including
              COVID-19 coverage. Available for travelers aged 2 months to 100
              years, eligible for visa applications, accessible to citizens of
              all countries, and conveniently purchasable online.
            </p>
          </RevealWrapper>
        </div>

        <div className="flex flex-col gap-3">
          <RevealWrapper>
            <div className="flex gap-3 items-center">
              <div className="bg-primary size-10 flex items-center justify-center rounded-xl">
                <EarthIcon className="size-6 text-background" />
              </div>
              <p className="text-lg font-semibold">Work all over the World</p>
            </div>
          </RevealWrapper>

          <RevealWrapper>
            <div className="flex gap-3 items-center">
              <div className="bg-primary size-10 flex items-center justify-center rounded-xl">
                <FileX2Icon className="size-6 text-background" />
              </div>
              <p className="text-lg font-semibold">
                No hidden clauses in the contract
              </p>
            </div>
          </RevealWrapper>

          <RevealWrapper>
            <div className="flex gap-3 items-center">
              <div className="bg-primary size-10 flex items-center justify-center rounded-xl">
                <GlobeIcon className="size-6 text-background" />
              </div>
              <p className="text-lg font-semibold">
                Get insurance policy online
              </p>
            </div>
          </RevealWrapper>
        </div>

        <RevealWrapper>
          <Link
            href="https://ektatraveling.tpx.li/BW3UYVLM"
            target="_blank"
            prefetch={false}
          >
            <Button>Get now online</Button>
          </Link>
        </RevealWrapper>
      </div>

      <RevealWrapper className="-order-1 md:order-1">
        <Image
          src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNIwFjHCoyR87ZeUV1n3a0QqkAs2XBYhPfrLxH"
          alt="cover"
          width={640}
          height={640}
          className="w-full h-auto rounded-2xl aspect-square object-cover object-center border border-border"
        />
      </RevealWrapper>
    </section>
  );
}
