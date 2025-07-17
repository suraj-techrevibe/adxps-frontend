import React from "react";
import Link from "next/link";

import {
  Card,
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
import { getInitials } from "@/lib/get-initials";
import { RevealWrapper } from "@/components/shared/reveal-wrapper";
import { travelPackages } from "@/constants/travel/travel-packages";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function TravelPackageSection() {
  return (
    <section
      id="packages"
      className="px-6 py-12 border-b border-border flex flex-col gap-6 md:gap-12 items-center"
    >
      <div className="text-center w-full max-w-2xl space-y-4">
        <div className="space-y-1">
          <RevealWrapper>
            <h2 className="scroll-m-20 text-3xl font-bold tracking-tight">
              Tailored Travel Packages
            </h2>
          </RevealWrapper>
          <RevealWrapper>
            <p className="text-muted-foreground">
              Wondering what&apos;s trending in travel right now? Discover our
              most popular packages and book your vacation with ease.
            </p>
          </RevealWrapper>
        </div>

        <RevealWrapper>
          <Link prefetch={false} href="/travel/packages" className="mt-1">
            <Button variant="outline">Explore more</Button>
          </Link>
        </RevealWrapper>
      </div>

      <RevealWrapper className="w-full">
        <Carousel className="w-full">
          <CarouselContent className="-ml-6">
            {travelPackages.map((option) => {
              const searchParams = new URLSearchParams({
                packageName: option.title,
                duration: option.duration.toString(),
                destinationLocation: option.location,
              });

              return (
                <CarouselItem
                  key={option.slug}
                  className="sm:basis-1/2 lg:basis-1/3 pl-6"
                >
                  <Card className="pt-0 gap-4">
                    <Avatar className="w-full h-48 rounded-none rounded-t-xl">
                      <AvatarImage src={option.cover} />
                      <AvatarFallback className="rounded-none text-3xl font-bold bg-accent">
                        {getInitials(option.title)}
                      </AvatarFallback>
                    </Avatar>

                    <CardHeader>
                      <CardTitle>{option.title}</CardTitle>
                      <CardDescription>
                        {option.pricing.length > 0 &&
                          `$${option.pricing[0].price} onwards ⋅ `}
                        {option.duration}
                        &nbsp;days
                      </CardDescription>
                    </CardHeader>

                    <CardFooter className="flex gap-2">
                      <Link
                        prefetch={false}
                        href={`/travel/book-package?${searchParams.toString()}`}
                        className="flex-1"
                      >
                        <Button className="w-full">Book now</Button>
                      </Link>
                      <Link
                        prefetch={false}
                        href={`/travel/packages/${option.slug}`}
                        className="flex-1"
                      >
                        <Button variant="outline" className="w-full">
                          View Details
                        </Button>
                      </Link>
                    </CardFooter>
                  </Card>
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
