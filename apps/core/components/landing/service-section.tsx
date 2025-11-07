import React from "react";
import Link from "next/link";
import Image from "next/image";

import { cn } from "@workspace/ui/lib/utils";
import { services } from "@/constants/services";

import { Button } from "@workspace/ui/components/button";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";
import { RemitCurrencyConvertor } from "@/components/landing/remit-currency-convertor";

export function ServiceSection() {
  return (
    <section id="services" className="px-6 py-12 border-b border-border">
      <div className="grid md:grid-cols-3 gap-1 md:gap-6">
        <RevealWrapper>
          <h3 className="scroll-m-20 text-3xl font-bold tracking-tight">
            What We Provide?
          </h3>
        </RevealWrapper>

        <div className="col-span-1 md:col-span-2 flex flex-col gap-4 items-start">
          <RevealWrapper>
            <p className="scroll-m-20 text-lg font-medium tracking-tight">
              We offer a range of services to support your travel, career,
              finance, and digital needs. Our services include travel and
              bookings, study and work abroad consultancy, tax return
              assistance, secure remittance, event booking, and IT solutions.
              Whether you&apos;re planning a trip, seeking global opportunities,
              managing finances, or building your digital presence—we&apos;re
              here to help, every step of the way.
            </p>
          </RevealWrapper>
        </div>
      </div>

      <div className="flex flex-col gap-6 lg:gap-12 mt-6 lg:mt-12">
        {services.map((service, serviceIndex) => {
          return (
            <div
              key={service.id}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
            >
              <div className="flex flex-col gap-4">
                <div className="flex flex-col items-start gap-2">
                  <RevealWrapper>
                    <Link
                      prefetch={false}
                      href={service.link.url}
                      target={service.link.target}
                      className="hover:underline"
                    >
                      <h4 className="scroll-m-20 text-2xl font-semibold tracking-tight">
                        {service.title}
                      </h4>
                    </Link>
                  </RevealWrapper>

                  <RevealWrapper className="block lg:hidden w-full">
                    {service.title === "Remittance" ? (
                      <RemitCurrencyConvertor />
                    ) : (
                      <Link
                        prefetch={false}
                        href={service.link.url}
                        target={service.link.target}
                      >
                        <Image
                          unoptimized={true}
                          src={service.imageUrl}
                          alt="cover"
                          width={600}
                          height={600}
                          className="object-cover w-full rounded-2xl aspect-video border shadow-sm"
                        />
                      </Link>
                    )}
                  </RevealWrapper>

                  <RevealWrapper>
                    <p className="scroll-m-20 text-base font-medium tracking-tight mt-1">
                      {service.description}
                    </p>
                  </RevealWrapper>
                </div>

                <RevealWrapper className="flex gap-2">
                  <Link
                    prefetch={false}
                    href={service.buttons.primary.href}
                    target={service.buttons.primary.target}
                  >
                    <Button size="default" className="cursor-pointer">
                      {service.buttons.primary.name}
                    </Button>
                  </Link>
                  {service.buttons.secondary && (
                    <Link
                      prefetch={false}
                      href={service.buttons.secondary.href}
                      target={service.buttons.secondary.target}
                    >
                      <Button
                        size="default"
                        variant="outline"
                        className="cursor-pointer"
                      >
                        {service.buttons.secondary.name}
                      </Button>
                    </Link>
                  )}
                </RevealWrapper>
              </div>

              <RevealWrapper
                className={cn(
                  "hidden lg:block",
                  (serviceIndex + 1) % 2 === 0
                    ? "order-1"
                    : "order-1 lg:-order-1"
                )}
              >
                {service.title === "Remittance" ? (
                  <RemitCurrencyConvertor />
                ) : (
                  <Link
                    prefetch={false}
                    href={service.link.url}
                    target={service.link.target}
                  >
                    <Image
                      unoptimized={true}
                      src={service.imageUrl}
                      alt="cover"
                      width={600}
                      height={600}
                      className="object-cover w-full rounded-2xl aspect-video border shadow-sm"
                    />
                  </Link>
                )}
              </RevealWrapper>
            </div>
          );
        })}
      </div>
    </section>
  );
}
