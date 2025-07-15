import React from "react";
import Link from "next/link";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
      <div className="text-center w-full max-w-2xl space-y-2">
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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
        {travelHotFlightDeals.map((flightDeal) => {
          const searchParams = new URLSearchParams({
            travelType: flightDeal.travelType,
            ticketCategory: flightDeal.ticketCategory,
            departureLocation: flightDeal.departureLocation,
            destinationLocation: flightDeal.destinationLocation,
          });

          return (
            <RevealWrapper key={flightDeal.id}>
              <Link
                prefetch={false}
                href={`/travel/book-flight?${searchParams.toString()}`}
              >
                <Card className="gap-4">
                  <CardHeader>
                    <CardTitle>{flightDeal.title}</CardTitle>
                    <CardDescription className="capitalize">
                      {flightDeal.ticketCategory
                        .split("_")
                        .join(" ")
                        .toLowerCase()}
                      &nbsp; &middot; &nbsp;
                      {flightDeal.travelType.split("_").join(" ").toLowerCase()}
                    </CardDescription>
                  </CardHeader>

                  <CardContent>
                    <div className="flex items-end gap-0.5">
                      <p className="text-2xl font-black leading-6">
                        ${flightDeal.price}
                      </p>
                      <p className="text-sm text-muted-foreground">onwards</p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </RevealWrapper>
          );
        })}
      </div>
    </section>
  );
}
