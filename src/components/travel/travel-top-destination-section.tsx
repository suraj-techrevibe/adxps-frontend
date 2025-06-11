import React from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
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

export function TravelTopDestinationSection() {
  return (
    <section
      id="top-destinations"
      className="px-6 py-12 border-b border-border flex flex-col gap-6 md:gap-12 items-center"
    >
      <div className="text-center w-full md:w-1/2 space-y-1">
        <h2 className="scroll-m-20 text-3xl font-bold tracking-tight">
          Top Destinations
        </h2>
        <p className="text-muted-foreground">
          Wondering what’s trending in travel right now? Discover our most
          popular packages and book your vacation with ease.
        </p>
      </div>

      <Carousel className="w-full">
        <CarouselContent className="-ml-6">
          {travelTopDestinations.map((destination) => (
            <CarouselItem
              key={destination.id}
              className="sm:basis-1/2 lg:basis-1/3 pl-6"
            >
              <Card className="pt-0 gap-4">
                <Avatar className="w-full h-48 rounded-none rounded-t-xl">
                  <AvatarImage src={destination.imageUrl} />
                  <AvatarFallback className="rounded-none text-3xl font-bold bg-accent">
                    {getInitials(destination.title)}
                  </AvatarFallback>
                </Avatar>

                <CardHeader>
                  <CardTitle>{destination.title}</CardTitle>
                  <CardDescription>
                    ${destination.price}/person &middot; {destination.totalDays}
                    &nbsp;days
                  </CardDescription>
                </CardHeader>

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
