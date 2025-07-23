import React from "react";
import { PackageOpenIcon } from "lucide-react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { TravelPackage } from "@/types/travel";
import { TravelPackageCard } from "@/components/travel/travel-package-card";
import Link from "next/link";
import { Button } from "../ui/button";

type TravelPackageMightLikeSectionProps = {
  relatedPackageSlugs: string[];
  travelPackages: TravelPackage[];
};

export function TravelPackageMightLikeSection({
  relatedPackageSlugs,
  travelPackages,
}: TravelPackageMightLikeSectionProps) {
  const relatedTravelPackages = travelPackages
    .filter((pkg) => relatedPackageSlugs.includes(pkg.slug))
    .sort(
      (a, b) =>
        relatedPackageSlugs.indexOf(a.slug) -
        relatedPackageSlugs.indexOf(b.slug)
    );

  return (
    <section className="py-12 flex flex-col gap-6 md:gap-12 items-center">
      <div className="text-center max-w-2xl space-y-1">
        <h2 className="scroll-m-20 text-3xl font-bold tracking-tight">
          You Might Also Like
        </h2>
        <p className="text-muted-foreground">
          Based on the destination and experiences you’re interested in, here
          are a few handpicked packages worth exploring next.
        </p>
      </div>

      <>
        {relatedTravelPackages.length === 0 ? (
          <div className="flex flex-col gap-2 items-center justify-center py-6">
            <PackageOpenIcon className="size-10" />

            <div className="text-center">
              <h3 className="font-bold text-xl">No packages found</h3>
              <p className="text-sm text-muted-foreground max-w-md">
                Looks like there are no related travel packages right now.
              </p>
            </div>

            <Link prefetch={false} href="/travel/packages">
              <Button variant="outline">Explore more</Button>
            </Link>
          </div>
        ) : (
          <Carousel className="w-full">
            <CarouselContent className="-ml-6">
              {relatedTravelPackages.map((option) => {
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
        )}
      </>
    </section>
  );
}
