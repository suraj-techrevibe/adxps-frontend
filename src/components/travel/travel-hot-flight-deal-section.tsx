import React from "react";
import Link from "next/link";
import Image from "next/image";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { RevealWrapper } from "@/components/shared/reveal-wrapper";
import { travelHotFlightDeals } from "@/constants/travel/travel-hot-flight-deals";

export function TravelHotFlightDealSection() {
  const urlSearchParams = new URLSearchParams({
    purpose: "Hot flight deals",
  });

  return (
    <section
      id="hot-flights"
      className="px-6 py-12 border-b border-border flex flex-col gap-6 md:gap-12 items-center"
    >
      <div className="text-center w-full max-w-2xl space-y-4">
        <div className="space-y-1">
          <RevealWrapper>
            <h2 className="scroll-m-20 text-3xl font-bold tracking-tight">
              Hot Flight Deals
            </h2>
          </RevealWrapper>
          <RevealWrapper>
            <p className="text-muted-foreground">
              Curious where you can fly for less? Explore our hottest flight
              deals and take off on your next adventure with ease.
            </p>
          </RevealWrapper>
        </div>

        <RevealWrapper>
          <Link
            prefetch={false}
            href={`/travel/contact?${urlSearchParams.toString()}`}
          >
            <Button variant="outline">Request deal</Button>
          </Link>
        </RevealWrapper>
      </div>

      <RevealWrapper className="w-full">
        <Carousel className="w-full">
          <CarouselContent className="-ml-6">
            {travelHotFlightDeals.map((flightDeal) => {
              const searchParams = new URLSearchParams({
                travelType: flightDeal.travelType,
                ticketCategory: flightDeal.ticketCategory,
                departureLocation: flightDeal.departureLocation,
                destinationLocation: flightDeal.destinationLocation,
              });

              return (
                <CarouselItem
                  key={flightDeal.id}
                  className="sm:basis-1/2 lg:basis-1/3 pl-6"
                >
                  <Link
                    prefetch={false}
                    href={`/travel/book-flight?${searchParams.toString()}`}
                  >
                    <div className="relative w-full h-[200px] rounded-xl border shadow-sm">
                      <div className="absolute inset-x-0 top-0 h-full w-full overflow-hidden rounded-xl z-0">
                        <Image
                          unoptimized={true}
                          src={flightDeal.cover}
                          alt="cover"
                          width={240}
                          height={240}
                          className="w-full h-full object-cover object-center"
                        />
                      </div>

                      <div className="absolute inset-0 bg-black/20 z-10 rounded-xl" />

                      <div className="relative z-10 text-center flex flex-col justify-center items-center gap-2 w-full h-full">
                        <div className="flex flex-col items-center gap-1">
                          <div className="bg-primary px-2 py-1 rounded-md">
                            <p className="text-white text-sm font-bold">
                              {flightDeal.title}
                            </p>
                          </div>
                          <div className="bg-primary px-2 py-1 rounded-md">
                            <p className="capitalize text-white text-sm font-bold">
                              {flightDeal.ticketCategory
                                .split("_")
                                .join(" ")
                                .toLowerCase()}
                              &nbsp; &middot; &nbsp;
                              {flightDeal.travelType
                                .split("_")
                                .join(" ")
                                .toLowerCase()}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1">
                          {`$${flightDeal.price}`.split("").map((c, i) => {
                            return (
                              <div
                                key={i}
                                className="bg-white w-9 h-14 rounded-md flex justify-center items-center"
                              >
                                <p className="text-4xl font-extrabold text-black">
                                  {c}
                                </p>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                    {/* <Card className="gap-4">
                      <CardHeader>
                        <CardTitle>{flightDeal.title}</CardTitle>
                        <CardDescription className="capitalize">
                          {flightDeal.ticketCategory
                            .split("_")
                            .join(" ")
                            .toLowerCase()}
                          &nbsp; &middot; &nbsp;
                          {flightDeal.travelType
                            .split("_")
                            .join(" ")
                            .toLowerCase()}
                        </CardDescription>
                      </CardHeader>

                      <CardContent>
                        <div className="flex items-end gap-0.5">
                          <p className="text-2xl font-black leading-6">
                            ${flightDeal.price}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            onwards
                          </p>
                        </div>
                      </CardContent>
                    </Card> */}
                  </Link>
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
