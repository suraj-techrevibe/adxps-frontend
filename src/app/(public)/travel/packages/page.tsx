import React from "react";
import { promises as fs } from "fs";

import { TravelPackage } from "@/types/travel";
import { TravelPackageCard } from "@/components/travel/travel-package-card";
import { TravelPackageFilter } from "@/components/travel/travel-package-filter";
import { TravelPackagePagination } from "@/components/travel/travel-package-pagination";

type TravelPackageListPageProps = {
  searchParams: Promise<{
    country?: string;
    minDuration?: string;
    maxDuration?: string;
    page?: string;
    limit?: string;
  }>;
};

export default async function TravelPackageListPage({
  searchParams,
}: TravelPackageListPageProps) {
  const resolvedSearchParams = await searchParams;

  const selectedCountries = resolvedSearchParams.country
    ? resolvedSearchParams.country.split(",").map((c) => c.trim().toLowerCase())
    : [];
  const minDuration = resolvedSearchParams.minDuration
    ? parseInt(resolvedSearchParams.minDuration)
    : 1;
  const maxDuration = resolvedSearchParams.maxDuration
    ? parseInt(resolvedSearchParams.maxDuration)
    : 30;
  const page = resolvedSearchParams.page
    ? parseInt(resolvedSearchParams.page)
    : 1;
  const limit = resolvedSearchParams.limit
    ? parseInt(resolvedSearchParams.limit)
    : 6;

  const file = await fs.readFile(
    process.cwd() + "/src/data/travel-packages.json",
    "utf8"
  );
  const data: TravelPackage[] = JSON.parse(file);

  const filteredTravelPackages = data
    .filter((pkg) => {
      const location = pkg.location.toLowerCase();
      const matchesCountry =
        selectedCountries.length === 0 ||
        selectedCountries.some((c) => location.includes(c));
      const matchesDuration =
        pkg.duration >= minDuration && pkg.duration <= maxDuration;

      return matchesCountry && matchesDuration;
    })
    .sort((a, b) => a.title.localeCompare(b.title));

  const totalTravelPackages = filteredTravelPackages.length;
  const totalPages = Math.ceil(totalTravelPackages / limit);

  const paginatedTravelPackages = filteredTravelPackages.slice(
    (page - 1) * limit,
    page * limit
  );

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
              ({totalTravelPackages} results found)
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {paginatedTravelPackages.map((option) => {
              return (
                <TravelPackageCard
                  key={option.slug}
                  travelPackageInfo={option}
                />
              );
            })}
          </div>

          <TravelPackagePagination
            page={page}
            totalPages={totalPages}
            searchParams={resolvedSearchParams}
          />
        </div>
      </div>
    </main>
  );
}
