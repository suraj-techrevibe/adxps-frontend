"use client";

import React from "react";
import Link from "next/link";
import { CloudAlertIcon, MapPinOffIcon } from "lucide-react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@workspace/ui/components/carousel";
import { Button } from "@workspace/ui/components/button";
import { Skeleton } from "@workspace/ui/components/skeleton";
import { FlightDealCard } from "@/components/flight/flight-deal-card";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

import { useGetTravelFlightDealsQuery } from "@/store/api/travel-api";

export function HotFlightDealSection() {
  const {
    data: travelFlightDeals,
    isLoading,
    isSuccess,
  } = useGetTravelFlightDealsQuery(`page=1&limit=12&sortBy=order`);

  const urlSearchParams = new URLSearchParams({
    purpose: "Hot flight deals",
  });

  return (
    <section
      id="hot-flight-deals"
      className="w-full bg-[#FEF5E6] py-16 md:py-20"
    >
      <div className="max-w-[80rem] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-10">
          <div>
            <RevealWrapper>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-[#2A2662]">
                Hot Deals
              </h2>
            </RevealWrapper>
            <RevealWrapper delay={0.1}>
              <p className="text-gray-500 mt-2 max-w-md">
                Curious where you can fly for less? Explore our hottest deals and
                take off on your next adventure with ease.
              </p>
            </RevealWrapper>
          </div>
          <RevealWrapper delay={0.15} className="flex items-center gap-4 flex-shrink-0">
            <Link prefetch={false} href={`/contact?${urlSearchParams.toString()}`}>
              <Button className="bg-[#F97316] hover:bg-[#ea6c0a] text-white rounded-lg px-6">
                Request a deal
              </Button>
            </Link>
            <Link prefetch={false} href="/book-flight" className="text-sm font-medium text-[#2A2662] hover:underline">
              Explore more
            </Link>
          </RevealWrapper>
        </div>

        {isLoading ? (
          <RevealWrapper className="w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {Array.from({ length: 2 }).map((_, index) => (
                <Skeleton key={index} className="w-full h-[260px] rounded-2xl" />
              ))}
            </div>
          </RevealWrapper>
        ) : !isSuccess ? (
          <RevealWrapper className="flex flex-col gap-2 items-center justify-center py-8">
            <CloudAlertIcon className="size-10 text-[#2A2662]/40" />
            <div className="text-center">
              <h3 className="font-bold text-xl text-[#2A2662]">Unable to display flight deals</h3>
              <p className="text-sm text-gray-500 max-w-md">
                There are currently no travel deals available. Please check back later for exciting offers!
              </p>
            </div>
          </RevealWrapper>
        ) : travelFlightDeals.results.length === 0 ? (
          <RevealWrapper className="flex flex-col gap-2 items-center justify-center py-8">
            <MapPinOffIcon className="size-10 text-[#2A2662]/40" />
            <div className="text-center">
              <h3 className="font-bold text-xl text-[#2A2662]">No flight deals found</h3>
              <p className="text-sm text-gray-500 max-w-md">
                Looks like there are no travel flight deals available right now. Check back soon!
              </p>
            </div>
          </RevealWrapper>
        ) : (
          <RevealWrapper className="w-full">
            <Carousel className="w-full">
              <CarouselContent className="-ml-6">
                {travelFlightDeals.results.map((travelFlightDeal) => {
                  const travelFlightDealParams =
                    travelFlightDeal.targetForm === "FLIGHT"
                      ? new URLSearchParams({
                          travelType: travelFlightDeal.travelType,
                          ticketCategory: travelFlightDeal.ticketCategory,
                          departureLocation: travelFlightDeal.departureLocation,
                          destinationLocation: travelFlightDeal.destinationLocation,
                          dealId: travelFlightDeal.id,
                          departureDate: travelFlightDeal.departureDate,
                          returnDate: travelFlightDeal.returnDate,
                        })
                      : new URLSearchParams({
                          packageName: `${travelFlightDeal.departureLocation} - ${travelFlightDeal.travelType}`,
                          departureDate: travelFlightDeal.departureDate,
                          address: travelFlightDeal.departureLocation,
                          destinationLocation: travelFlightDeal.destinationLocation,
                        });

                  return (
                    <CarouselItem key={travelFlightDeal.id} className="sm:basis-1/2 pl-6">
                      <Link
                        prefetch={false}
                        href={
                          travelFlightDeal.targetForm === "FLIGHT"
                            ? `/book-flight?${travelFlightDealParams.toString()}`
                            : `/book-package?${travelFlightDealParams.toString()}`
                        }
                      >
                        <FlightDealCard travelFlightDealInfo={travelFlightDeal} />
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
      </div>
    </section>
  );
}
