import React from "react";
import Link from "next/link";
import { ChevronRightIcon } from "lucide-react";

import { services } from "@/constants/services";

import { Badge } from "@workspace/ui/components/badge";

export function ServiceSection() {
  return (
    <section
      id="service-section"
      className="px-6 py-12 max-w-[80rem] mx-auto space-y-12"
    >
      <div className="max-w-2xl mx-auto flex flex-col gap-2 items-center text-center">
        <Badge variant="outline">What we provide?</Badge>

        <h3 className="font-display text-3xl font-bold">Our Services</h3>

        <p className="text-base text-muted-foreground">
          We offer a range of services to support your travel, career, finance,
          and digital needs—helping you plan, grow, and succeed every step of
          the way.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => {
          return (
            <Link key={service.id} href={service.link} prefetch={false}>
              <div className="space-y-4 bg-[#FDEBCE] px-6 py-6 rounded-2xl">
                <service.icon className="size-9" />

                <div className="space-y-1">
                  <h4 className="font-display text-xl font-bold">
                    {service.title}
                  </h4>

                  <p className="line-clamp-2 text-sm text-muted-foreground">
                    {service.description}
                  </p>
                </div>

                <div className="flex gap-1 items-center">
                  <p className="text-sm font-medium">Learn more</p>
                  <ChevronRightIcon className="size-4" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
