import React from "react";
import Link from "next/link";
import Image from "next/image";

import { services } from "@/constants/services";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@workspace/ui/components/accordion";
import { Badge } from "@workspace/ui/components/badge";
import { Button } from "@workspace/ui/components/button";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";
import { RemitCurrencyConvertor } from "@/components/landing/remit-currency-convertor";

export function ServiceSection() {
  return (
    <section
      id="service-section"
      className="px-6 py-12 max-w-[80rem] mx-auto space-y-12"
    >
      <div className="max-w-2xl mx-auto flex flex-col gap-2 items-center text-center">
        <RevealWrapper>
          <Badge variant="outline">What we provide?</Badge>
        </RevealWrapper>

        <RevealWrapper>
          <h3 className="font-display text-3xl font-bold">Our Services</h3>
        </RevealWrapper>

        <RevealWrapper>
          <p className="text-base text-muted-foreground">
            We offer a range of services to support your travel, career,
            finance, and digital needs—helping you plan, grow, and succeed every
            step of the way.
          </p>
        </RevealWrapper>
      </div>

      <Accordion type="single" className="w-full" defaultValue="service-1">
        {services.map((service, index) => {
          return (
            <RevealWrapper
              key={service.id}
              className="border-b last:border-b-0"
            >
              <AccordionItem value={service.id}>
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex flex-row gap-4 sm:gap-12 lg:gap-48 items-start">
                    <p className="font-display font-bold text-xl sm:text-2xl">
                      {(index + 1).toString().padStart(2, "0")}
                    </p>

                    <p className="font-display font-bold text-xl sm:text-2xl">
                      {service.title}
                    </p>
                  </div>
                </AccordionTrigger>

                <AccordionContent>
                  <div className="pl-0 sm:pl-20 lg:pl-56">
                    <div className="flex flex-col lg:flex-row items-start gap-6">
                      <div className="w-full md:min-w-105 md:max-w-105">
                        {service.title === "Remittance" ? (
                          <RemitCurrencyConvertor />
                        ) : (
                          <Image
                            src={service.imageUrl}
                            alt={service.title}
                            width={360}
                            height={240}
                            className="w-full h-auto aspect-video rounded-2xl object-cover pointer-events-none"
                          />
                        )}
                      </div>

                      <div className="space-y-4">
                        <p className="text-muted-foreground">
                          {service.description}
                        </p>

                        <div className="flex gap-2 items-center flex-wrap">
                          <Link
                            href={service.buttons.primary.link}
                            prefetch={false}
                          >
                            <Button>{service.buttons.primary.name}</Button>
                          </Link>

                          {service.buttons.secondary && (
                            <Link
                              href={service.buttons.secondary.link}
                              prefetch={false}
                            >
                              <Button variant="outline">
                                {service.buttons.secondary.name}
                              </Button>
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </RevealWrapper>
          );
        })}
      </Accordion>
    </section>
  );
}
