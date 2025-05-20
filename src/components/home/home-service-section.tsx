import React from "react";
import Link from "next/link";
import Image from "next/image";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { homeServices } from "@/constants/home-services";

export function HomeServiceSection() {
  return (
    <section id="services" className="px-6 py-12 border-b border-border">
      <div className="grid md:grid-cols-3 gap-1 md:gap-6">
        <h3 className="scroll-m-20 text-3xl font-bold tracking-tight">
          What We Provide?
        </h3>

        <div className="md:col-span-2 flex flex-col gap-4 items-start">
          <p className="scroll-m-20 text-xl font-medium tracking-tight">
            We offer a range of services to support your travel, career,
            finance, and digital needs. Our services include travel and
            bookings, study and work abroad consultancy, tax return assistance,
            secure remittance, event booking, and IT solutions. Whether you're
            planning a trip, seeking global opportunities, managing finances, or
            building your digital presence—we're here to help, every step of the
            way.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-6 lg:gap-12 mt-6 lg:mt-12">
        {homeServices.map((service, serviceIndex) => {
          return (
            <div
              key={service.id}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
            >
              <div className="flex flex-col gap-4">
                <div>
                  <h4 className="scroll-m-20 text-2xl font-semibold tracking-tight">
                    {service.title}
                  </h4>
                  <p className="scroll-m-20 text-lg font-medium tracking-tight mt-1">
                    {service.description}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Link
                    href={service.buttons.primary.href}
                    target={service.buttons.primary.target}
                  >
                    <Button size="lg" className="cursor-pointer">
                      {service.buttons.primary.name}
                    </Button>
                  </Link>
                  {service.buttons.secondary && (
                    <Link
                      href={service.buttons.secondary.href}
                      target={service.buttons.secondary.target}
                    >
                      <Button
                        size="lg"
                        variant="outline"
                        className="cursor-pointer"
                      >
                        {service.buttons.secondary.name}
                      </Button>
                    </Link>
                  )}
                </div>
              </div>

              <Image
                src={service.imageUrl}
                alt="cover"
                width={600}
                height={600}
                className={cn(
                  "object-cover w-full rounded-2xl aspect-video",
                  (serviceIndex + 1) % 2 === 0
                    ? "order-1 lg:-order-1"
                    : "order-1"
                )}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
