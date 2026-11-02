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
      className="relative overflow-hidden pb-0"
      style={{
        backgroundImage: "url('/images/packages-bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Gradient: beige at top (for header readability), dark overlay at bottom (for cards) */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#FEF5E6] via-[#FEF5E6]/60 to-black/55" />

      {/* Content */}
      <div className="relative z-10 max-w-[80rem] mx-auto px-6 md:px-12 pt-10 pb-24">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-10">
          <div>
            <RevealWrapper>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-[#2A2662]">
                Tailored Travel Packages
              </h2>
            </RevealWrapper>
            <RevealWrapper delay={0.1}>
              <p className="text-gray-600 mt-2 max-w-md">
                Wondering what&apos;s trending in travel right now? Discover our
                most popular packages and book your vacation with ease.
              </p>
            </RevealWrapper>
          </div>
          <RevealWrapper delay={0.15} className="flex items-center gap-4 flex-shrink-0">
            <Link prefetch={false} href="/book-package?custom=true">
              <Button className="bg-[#F97316] hover:bg-[#ea6c0a] text-white rounded-lg px-6">
                Request a deal
              </Button>
            </Link>
            <Link
              prefetch={false}
              href="/packages"
              className="text-sm font-medium text-[#2A2662] hover:underline"
            >
              Explore more
            </Link>
          </RevealWrapper>
        </div>

        {filteredTravelPackages.length === 0 ? (
          <RevealWrapper className="flex flex-col gap-2 items-center justify-center py-8">
            <PackageOpenIcon className="size-10 text-white/60" />
            <div className="text-center">
              <h3 className="font-bold text-xl text-white">No packages found</h3>
              <p className="text-sm text-white/70 max-w-md">
                Looks like there are no travel packages available right now. Check
                back soon for exciting adventures!
              </p>
            </div>
          </RevealWrapper>
        ) : (
          <RevealWrapper className="w-full">
            <Carousel className="w-full">
              <CarouselContent className="-ml-6">
                {filteredTravelPackages.map((option) => (
                  <CarouselItem
                    key={option.slug}
                    className="sm:basis-1/2 lg:basis-1/3 pl-6"
                  >
                    <PackageCard packageInfo={option} />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="-left-10 rounded-lg bg-white/80 border-white text-[#2A2662] hover:bg-white shadow-md" />
              <CarouselNext className="-right-10 rounded-lg bg-white/80 border-white text-[#2A2662] hover:bg-white shadow-md" />
            </Carousel>
          </RevealWrapper>
        )}
      </div>

      {/* Wave bottom border */}
      <div className="absolute bottom-0 left-0 right-0 z-10 leading-[0]">
        <svg
          viewBox="0 0 1440 80"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-16 md:h-20"
        >
          <path
            d="M0,40 C180,80 360,0 540,40 C720,80 900,0 1080,40 C1260,80 1350,20 1440,40 L1440,80 L0,80 Z"
            fill="#FEF5E6"
          />
        </svg>
      </div>
    </section>
  );
}
