import React from "react";
import Link from "next/link";
import Image from "next/image";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { homeServices } from "@/constants/home-services";

export function HomeServiceSection() {
  return (
    <section className="px-6 py-12">
      <div className="grid md:grid-cols-3 gap-1 md:gap-6">
        <h3 className="text-3xl font-black">What We Provide?</h3>

        <div className="md:col-span-2 flex flex-col gap-4 items-start">
          <p className="text-xl font-semibold">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptates
            qui odit corporis, possimus voluptatum non? Ipsum obcaecati at
            eligendi amet doloremque eaque, ipsa vel inventore atque,
            necessitatibus ab aut debitis architecto, illum quis! Modi adipisci,
            ipsam, corrupti totam unde quaerat voluptate, veritatis nulla facere
            amet ullam sed illum placeat eligendi.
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
              <div className="flex flex-col gap-2">
                <div>
                  <h4 className="text-2xl font-bold">{service.title}</h4>
                  <p className="text-lg font-semibold">{service.description}</p>
                </div>
                <Link href={service.link.href} target={service.link.target}>
                  <Button size="lg" className="cursor-pointer">
                    {service.link.name}
                  </Button>
                </Link>
              </div>

              <Image
                src={service.imageUrl}
                alt="cover"
                width={480}
                height={480}
                className={cn(
                  "object-cover w-full rounded-2xl aspect-video",
                  (serviceIndex + 1) % 2 === 0
                    ? "order:1 lg:-order-1"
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
