import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRightIcon } from "lucide-react";

import { RevealWrapper } from "@/components/shared/reveal-wrapper";
import { consultServices } from "@/constants/consult/consult-services";

export function ConsultServiceSection() {
  return (
    <section
      id="services"
      className="px-6 py-12 border-b border-border flex flex-col gap-6 md:gap-12 items-center"
    >
      <div className="text-center w-full max-w-2xl space-y-1">
        <RevealWrapper>
          <h2 className="scroll-m-20 text-3xl font-bold tracking-tight">
            Our Services
          </h2>
        </RevealWrapper>
        <RevealWrapper>
          <p className="text-muted-foreground">
            Looking for expert guidance? We offer trusted help in education,
            migration, career programs, and PTE preparation—your future starts
            here.
          </p>
        </RevealWrapper>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
        {consultServices.map((option) => {
          return (
            <Link key={option.id} href={option.href}>
              <RevealWrapper className="relative w-full h-[400px] rounded-xl border shadow-sm px-6 py-6 flex flex-col gap-2 justify-end">
                <div className="absolute inset-x-0 top-0 h-full w-full overflow-hidden rounded-xl z-0">
                  <Image
                    src={option.imageUrl}
                    alt="cover"
                    width={400}
                    height={400}
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                <div className="absolute inset-0 bg-black/30 z-10 rounded-xl" />

                <div className="relative z-10 space-y-1">
                  <p className="text-white text-lg font-bold">{option.title}</p>
                  <div className="flex gap-1 items-center text-white">
                    <p className="font-bold">Learn more</p>
                    <ChevronRightIcon className="size-5" />
                  </div>
                </div>
              </RevealWrapper>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
