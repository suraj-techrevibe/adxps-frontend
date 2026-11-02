import React from "react";
import Link from "next/link";
import Image from "next/image";
import { BadgePercentIcon, ClockIcon, MessagesSquareIcon } from "lucide-react";

import { Button } from "@workspace/ui/components/button";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

export function MortgageBrokerSection() {
  return (
    <section
      id="visa-assistance"
      className="px-6 py-12 border-b border-border flex flex-col-reverse md:grid md:grid-cols-2 gap-8 sm:gap-12"
    >
      <div className="space-y-6">
        <div className="flex flex-col gap-1">
          <RevealWrapper>
            <h2 className="scroll-m-20 text-3xl font-bold tracking-tight">
              Your Dream Home Starts Here
            </h2>
          </RevealWrapper>
          <RevealWrapper>
            <p className="text-muted-foreground">
              Navigate the mortgage process with confidence and clarity. We
              simplify every step by ensuring you get access to the best options
              available. Our expert guidance helps you find a home loan solution
              tailored to your financial goals, budget, and lifestyle—so you can
              move forward knowing you&apos;ve made the right choice.
            </p>
          </RevealWrapper>
        </div>

        <div className="flex flex-col gap-4">
          <RevealWrapper>
            <div className="flex gap-3 items-center">
              <div className="bg-primary size-10 shrink-0 flex items-center justify-center rounded-xl">
                <MessagesSquareIcon className="size-6 text-background" />
              </div>

              <div>
                <p className="text-lg font-semibold">Expert Guidance</p>
                <p className="text-sm text-muted-foreground">
                  Our experts guide you from pre-approval to closing—every step
                  of the way.
                </p>
              </div>
            </div>
          </RevealWrapper>

          <RevealWrapper>
            <div className="flex gap-3 items-center">
              <div className="bg-primary size-10 flex shrink-0 items-center justify-center rounded-xl">
                <ClockIcon className="size-6 text-background" />
              </div>

              <div>
                <p className="text-lg font-semibold">Fast Approval</p>
                <p className="text-sm text-muted-foreground">
                  Get pre-approved in minutes and close faster with our digital
                  process.
                </p>
              </div>
            </div>
          </RevealWrapper>

          <RevealWrapper>
            <div className="flex gap-3 items-center">
              <div className="bg-primary size-10 flex shrink-0 items-center justify-center rounded-xl">
                <BadgePercentIcon className="size-6 text-background" />
              </div>

              <div>
                <p className="text-lg font-semibold">Competitive Rates</p>
                <p className="text-sm text-muted-foreground">
                  Access exclusive rates and deals from our trusted lender
                  network.
                </p>
              </div>
            </div>
          </RevealWrapper>
        </div>

        <RevealWrapper className="px-6 py-6 rounded-2xl border flex flex-col lg:flex-row gap-6 items-center justify-center relative overflow-hidden">
          <div className="max-w-2xl text-center lg:text-start">
            <h3 className="font-display font-bold text-xl">
              Ready to Get Started?
            </h3>
            <p className="text-sm text-muted-foreground">
              Take the first step toward homeownership. Get your free
              consultation and rate quote today.
            </p>
          </div>

          <Link href="/mortgage-broker/contact" prefetch={false}>
            <Button size="lg" className="cursor-pointer">
              Contact us
            </Button>
          </Link>
        </RevealWrapper>
      </div>

      <RevealWrapper>
        <Image
          src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNkIiGW8ZDbd0ZxQyCRmHhnWNvqYwcof38FPUz"
          alt="cover"
          width={640}
          height={640}
          className="w-full h-auto rounded-2xl aspect-square object-cover object-top border border-border"
        />
      </RevealWrapper>
    </section>
  );
}
