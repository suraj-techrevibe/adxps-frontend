import React from "react";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { getInitials } from "@/helpers/getInitials";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { travelTopDestinations } from "@/constants/travel/travel-top-destinations";
import { travelHotFlightDeals } from "@/constants/travel/travel-hot-flight-deals";

export function TravelHotFlightDealSection() {
  return (
    <section
      id="top-destinations"
      className="px-6 py-12 border-b border-border flex flex-col gap-6 md:gap-12 items-center"
    >
      <div className="text-center w-full md:w-1/2 space-y-1">
        <h2 className="scroll-m-20 text-3xl font-bold tracking-tight">
          Hot Flight Deals
        </h2>
        <p className="text-muted-foreground">
          Curious where you can fly for less? Explore our hottest flight deals
          and take off on your next adventure with ease.
        </p>
      </div>

      <Carousel className="w-full">
        <CarouselContent className="-ml-6">
          {travelHotFlightDeals.map((flight) => (
            <CarouselItem
              key={flight.id}
              className="sm:basis-1/2 lg:basis-1/3 pl-6"
            >
              <Card className="pt-0 gap-4">
                <CardHeader className="p-0">
                  <Avatar className="w-full h-48 rounded-none rounded-t-xl">
                    <AvatarImage src={flight.imageUrl} />
                    <AvatarFallback className="rounded-none text-3xl font-bold bg-accent/50">
                      {getInitials(flight.destinationLocation.split(" ")[0])}
                    </AvatarFallback>
                  </Avatar>
                </CardHeader>

                <CardContent>
                  <p className="font-semibold">
                    {flight.departureLocation} to {flight.destinationLocation}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    ${flight.price}/person &middot; {flight.ticketCategory}
                  </p>
                </CardContent>

                <CardFooter>
                  <Button className="w-full">Book now</Button>
                </CardFooter>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>

        <div className="w-full flex gap-4 items-center justify-center mt-6">
          <CarouselPrevious className="relative top-0 left-0 translate-0 rounded-md" />
          <CarouselNext className="relative top-0 right-0 translate-0 rounded-md" />
        </div>
      </Carousel>
    </section>
  );
}
