import React from "react";

import { travelPackages } from "@/constants/travel/travel-packages";
import { TravelPackageCard } from "@/components/travel/travel-package-card";
import { TravelPackageFilter } from "@/components/travel/travel-package-filter";

type TravelPackageListPageProps = {
  searchParams: Promise<{
    country?: string;
    minDuration?: string;
    maxDuration?: string;
  }>;
};

export default async function TravelPackageListPage({
  searchParams,
}: TravelPackageListPageProps) {
  const params = await searchParams;

  const selectedCountries = params.country
    ? params.country.split(",").map((c) => c.trim().toLowerCase())
    : [];
  const minDuration = params.minDuration ? parseInt(params.minDuration) : 1;
  const maxDuration = params.maxDuration ? parseInt(params.maxDuration) : 30;

  const filteredPackages = travelPackages.filter((pkg) => {
    const location = pkg.location.toLowerCase();
    const matchesCountry =
      selectedCountries.length === 0 ||
      selectedCountries.some((c) => location.includes(c));
    const matchesDuration =
      pkg.duration >= minDuration && pkg.duration <= maxDuration;

    return matchesCountry && matchesDuration;
  });

  return (
    <main className="w-full max-w-[80rem] mx-auto">
      <div className="px-6 py-12 grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <TravelPackageFilter
            selectedCountries={selectedCountries}
            minDuration={minDuration}
            maxDuration={maxDuration}
          />
        </div>

        <div className="lg:col-span-3 space-y-4">
          <div>
            <h2 className="scroll-m-20 text-2xl font-bold tracking-tight">
              Travel Packages
            </h2>
            <p className="text-sm text-muted-foreground">
              ({filteredPackages.length} results found)
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredPackages.map((option) => {
              return (
                <TravelPackageCard
                  key={option.slug}
                  travelPackageInfo={option}
                />
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}
