import React from "react";

import {
  Carousel,
  CarouselContent,
  CarouselIndicator,
  CarouselItem,
} from "@/components/ui/carousel";
import { travelHowTos } from "@/constants/travel/travel-how-tos";
import { RevealWrapper } from "@/components/shared/reveal-wrapper";

export function TravelHowToBookSection() {
  return (
    <section
      id="how-to-book"
      className="px-6 py-12 border-b border-border flex flex-col gap-6 md:gap-12 items-center"
    >
      <div className="text-center w-full max-w-2xl space-y-1">
        <RevealWrapper>
          <h2 className="scroll-m-20 text-3xl font-bold tracking-tight">
            How to Book?
          </h2>
        </RevealWrapper>
        <RevealWrapper>
          <p className="text-muted-foreground">
            Ready to explore the world? With just three easy steps, you can turn
            your travel dreams into reality.
          </p>
        </RevealWrapper>
      </div>

      <RevealWrapper className="w-full">
        <Carousel className="w-full">
          <CarouselContent className="-ml-6">
            {travelHowTos.map((item) => {
              return (
                <CarouselItem key={item.id} className="md:basis-1/3 pl-6">
                  <li className="flex flex-col gap-2 items-center text-center">
                    <item.icon className="w-32 h-auto" />

                    <div className="space-y-1">
                      <h4 className="text-xl font-semibold">{item.title}</h4>
                      <p className="text-base text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </li>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselIndicator className="flex md:hidden" />
        </Carousel>
      </RevealWrapper>
    </section>
  );
}
