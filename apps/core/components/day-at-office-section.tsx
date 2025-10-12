import React from "react";
import Image from "next/image";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@workspace/ui/components/carousel";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

import { officeActivities } from "@/constants/office-activities";

export function DayAtOfficeSection() {
  return (
    <section
      id="day-at-office"
      className="px-6 py-12 flex flex-col gap-6 md:gap-12 items-center border-b"
    >
      <div className="text-center w-full max-w-2xl space-y-1">
        <RevealWrapper>
          <h2 className="scroll-m-20 text-3xl font-bold tracking-tight">
            A Day at ADXPS
          </h2>
        </RevealWrapper>
        <RevealWrapper>
          <p className="text-muted-foreground">
            Get an inside look at our daily operations, team collaborations, and
            office culture
          </p>
        </RevealWrapper>
      </div>

      <RevealWrapper className="max-w-3xl">
        <Carousel className="w-full">
          <CarouselContent className="-ml-6">
            {officeActivities.map((option) => {
              return (
                <CarouselItem key={option.caption} className="pl-6">
                  <Image
                    alt={option.caption}
                    src={option.url}
                    unoptimized={true}
                    width={480}
                    height={480}
                    className="w-full h-auto aspect-video object-cover object-center rounded-xl"
                  />
                </CarouselItem>
              );
            })}
          </CarouselContent>

          <div className="w-full flex gap-4 items-center justify-center mt-6">
            <CarouselPrevious className="relative top-0 left-0 translate-0 rounded-md" />
            <CarouselNext className="relative top-0 right-0 translate-0 rounded-md" />
          </div>
        </Carousel>
      </RevealWrapper>
    </section>
  );
}
