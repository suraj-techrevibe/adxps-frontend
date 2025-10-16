import React from "react";
import Link from "next/link";
import { PackageOpenIcon } from "lucide-react";

import travelPackages from "@/data/travel-packages.json";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@workspace/ui/components/carousel";
import { Button } from "@workspace/ui/components/button";
import { PackageCard } from "@/components/package/package-card";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

export async function PackageSection() {
  const filteredTravelPackages = travelPackages
    .filter((pkg) => pkg.isHighlighted)
    .sort((a, b) => a.title.localeCompare(b.title))
    .slice(0, 6);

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

        <RevealWrapper className="flex items-center justify-center gap-2">
          <Link prefetch={false} href="/packages">
            <Button variant="default">Explore more</Button>
          </Link>
          <Link prefetch={false} href="/book-package?custom=true">
            <Button variant="outline">Customize package</Button>
          </Link>
        </RevealWrapper>
      </div>

      {filteredTravelPackages.length === 0 ? (
        <RevealWrapper className="flex flex-col gap-2 items-center justify-center py-8">
          <PackageOpenIcon className="size-10" />

          <div className="text-center">
            <h3 className="font-bold text-xl">No packages found</h3>
            <p className="text-sm text-muted-foreground max-w-md">
              Looks like there are no travel packages available right now. Check
              back soon for exciting adventures!
            </p>
          </div>
        </RevealWrapper>
      ) : (
        <RevealWrapper className="w-full">
          <Carousel className="w-full">
            <CarouselContent className="-ml-6">
              {filteredTravelPackages.map((option) => {
                return (
                  <CarouselItem
                    key={option.slug}
                    className="sm:basis-1/2 lg:basis-1/3 pl-6"
                  >
                    <PackageCard packageInfo={option} />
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
