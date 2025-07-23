import React from "react";
import Link from "next/link";
import { promises as fs } from "fs";
import { CloudAlertIcon, PackageOpenIcon } from "lucide-react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { TravelPackage } from "@/types/travel";
import { Button } from "@/components/ui/button";
import { RevealWrapper } from "@/components/shared/reveal-wrapper";
import { TravelPackageCard } from "@/components/travel/travel-package-card";

export async function TravelPackageSection() {
  let filteredTravelPackages: TravelPackage[] = [];
  let hasError = false;

  try {
    const file = await fs.readFile(
      process.cwd() + "/src/data/travel-packages.json",
      "utf8"
    );
    const data: TravelPackage[] = JSON.parse(file);

    filteredTravelPackages = data
      .filter((pkg) => pkg.isHighlighted)
      .sort((a, b) => a.title.localeCompare(b.title))
      .slice(0, 6);
  } catch (error) {
    hasError = true;
  }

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

      {hasError ? (
        <RevealWrapper className="flex flex-col gap-2 items-center justify-center py-8">
          <CloudAlertIcon className="size-10" />

          <div className="text-center">
            <h3 className="font-bold text-xl">Failed to load</h3>
            <p className="text-sm text-muted-foreground max-w-md">
              We encountered a problem while showing travel packages. Please try
              again later.
            </p>
          </div>
        </RevealWrapper>
      ) : (
        <>
          {filteredTravelPackages.length === 0 ? (
            <RevealWrapper className="flex flex-col gap-2 items-center justify-center py-8">
              <PackageOpenIcon className="size-10" />

              <div className="text-center">
                <h3 className="font-bold text-xl">No packages found</h3>
                <p className="text-sm text-muted-foreground max-w-md">
                  Looks like there are no travel packages available right now.
                  Check back soon for exciting adventures!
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
                        <TravelPackageCard travelPackageInfo={option} />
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
        </>
      )}
    </section>
  );
}
