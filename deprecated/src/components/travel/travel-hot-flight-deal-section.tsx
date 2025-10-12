"use client";

import React from "react";
import Link from "next/link";
import { CloudAlertIcon, MapPinOffIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { TravelFlightDealStatusEnum } from "@/types/travel";
import { RevealWrapper } from "@/components/shared/reveal-wrapper";
import { useGetTravelFlightDealsQuery } from "@/store/api/travelApi";
import { TravelFlightDealCard } from "@/components/travel/travel-flight-deal-card";

export function TravelHotFlightDealSection() {
  const {
    data: travelFlightDeals,
    isLoading,
    isSuccess,
  } = useGetTravelFlightDealsQuery(
    `page=1&limit=12&sortBy=order&status=${TravelFlightDealStatusEnum.PUBLISHED}`
  );

  const urlSearchParams = new URLSearchParams({
    purpose: "Hot flight deals",
  });

  return (
    <section
      id="hot-flight-deals"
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

      {isLoading ? (
        <RevealWrapper className="w-full">
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 3 }).map((_, index) => {
                return (
                  <Skeleton
                    key={index}
                    className={cn(
                      "w-full h-[260px] bg-zinc-200 rounded-xl",
                      index === 2 && "hidden lg:block",
                      index === 1 && "hidden sm:block"
                    )}
                  />
                );
              })}
            </div>

            <div className="flex gap-4 justify-center">
              <Skeleton className="size-8 bg-zinc-200" />
              <Skeleton className="size-8 bg-zinc-200" />
            </div>
          </div>
        </RevealWrapper>
      ) : !isSuccess ? (
        <RevealWrapper className="flex flex-col gap-2 items-center justify-center py-8">
          <CloudAlertIcon className="size-10" />

          <div className="text-center">
            <h3 className="font-bold text-xl">
              Unable to display flight deals
            </h3>
            <p className="text-sm text-muted-foreground max-w-md">
              There are currently no travel deals available. Please check back
              later for exciting offers!
            </p>
          </div>
        </RevealWrapper>
      ) : travelFlightDeals.results.length === 0 ? (
        <RevealWrapper className="flex flex-col gap-2 items-center justify-center py-8">
          <MapPinOffIcon className="size-10" />

          <div className="text-center">
            <h3 className="font-bold text-xl">No flight deals found</h3>
            <p className="text-sm text-muted-foreground max-w-md">
              Looks like there are no travel flight deals available right now.
              Check back soon for exciting deals!
            </p>
          </div>
        </RevealWrapper>
      ) : (
        <RevealWrapper className="w-full">
          <Carousel className="w-full">
            <CarouselContent className="-ml-6">
              {travelFlightDeals.results.map((travelFlightDeal) => {
                const travelFlightDealParams = new URLSearchParams({
                  travelType: travelFlightDeal.travelType,
                  ticketCategory: travelFlightDeal.ticketCategory,
                  departureLocation: travelFlightDeal.departureLocation,
                  destinationLocation: travelFlightDeal.destinationLocation,
                  dealId: travelFlightDeal.id,
                  departureDate: travelFlightDeal.departureDate,
                  returnDate: travelFlightDeal.returnDate,
                });

                return (
                  <CarouselItem
                    key={travelFlightDeal.id}
                    className="sm:basis-1/2 lg:basis-1/3 pl-6"
                  >
                    <Link
                      prefetch={false}
                      href={`/travel/book-flight?${travelFlightDealParams.toString()}`}
                    >
                      <TravelFlightDealCard
                        travelFlightDealInfo={travelFlightDeal}
                      />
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
      )}
    </section>
  );
}
