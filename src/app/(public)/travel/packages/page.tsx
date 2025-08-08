import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { PackageOpenIcon } from "lucide-react";

import {
  parseSearchParamAsArray,
  parseSearchParamAsString,
} from "@/lib/parse-search-param";
import { Button } from "@/components/ui/button";
import travelPackages from "@/data/travel-packages.json";
import { TravelPackageCard } from "@/components/travel/travel-package-card";
import { TravelPackageFilter } from "@/components/travel/travel-package-filter";
import { TravelPackagePagination } from "@/components/travel/travel-package-pagination";
import { TravelPackageFilterSheet } from "@/components/travel/travel-package-filter-sheet";

export const metadata: Metadata = {
  title: "Packages - AD Travel",
  description:
    "Explore a wide range of travel packages with AD Travel, designed to suit every budget and destination.",
};

type TravelPackageListPageProps = {
  searchParams: Promise<{
    country?: string | string[];
    minDuration?: string | string[];
    maxDuration?: string | string[];
    page?: string | string[];
    limit?: string | string[];
  }>;
};

export default async function TravelPackageListPage({
  searchParams,
}: TravelPackageListPageProps) {
  const resolvedSearchParams = await searchParams;

  const selectedCountries = parseSearchParamAsArray(
    resolvedSearchParams.country
  );
  const minDuration = parseInt(
    parseSearchParamAsString(resolvedSearchParams.minDuration, "1")
  );
  const maxDuration = parseInt(
    parseSearchParamAsString(resolvedSearchParams.maxDuration, "30")
  );
  const page = parseInt(
    parseSearchParamAsString(resolvedSearchParams.page, "1")
  );
  const limit = parseInt(
    parseSearchParamAsString(resolvedSearchParams.limit, "6")
  );

  const filteredTravelPackages = travelPackages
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

  const totalPages = Math.ceil(filteredTravelPackages.length / limit);
  const paginatedTravelPackages = filteredTravelPackages.slice(
    (page - 1) * limit,
    page * limit
  );

  return (
    <main className="w-full max-w-[80rem] mx-auto">
      <div className="px-6 py-12 grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="hidden lg:block lg:col-span-1">
          <TravelPackageFilter
            selectedCountries={selectedCountries}
            minDuration={minDuration}
            maxDuration={maxDuration}
          />
        </div>

        <div className="lg:col-span-3 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="scroll-m-20 text-2xl font-bold tracking-tight">
                Travel Packages
              </h2>
              <p className="text-sm text-muted-foreground">
                ({filteredTravelPackages.length} results found)
              </p>
            </div>

            <TravelPackageFilterSheet
              selectedCountries={selectedCountries}
              minDuration={minDuration}
              maxDuration={maxDuration}
            />
          </div>

          {filteredTravelPackages.length === 0 ? (
            <div className="flex flex-col gap-3 items-center justify-center py-12">
              <PackageOpenIcon className="size-12" />

              <div className="text-center">
                <h3 className="font-bold text-xl">No Packages Found</h3>
                <p className="text-sm text-muted-foreground max-w-xl">
                  Try adjusting your filters to explore more options, or take
                  control and customize a travel package tailored specifically
                  to your preferences.
                </p>
              </div>

              <Link prefetch={false} href="/travel/book-package?custom=true">
                <Button variant="outline">Customize package</Button>
              </Link>
            </div>
          ) : (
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
          )}

          {totalPages > 1 && (
            <TravelPackagePagination
              page={page}
              totalPages={totalPages}
              searchParams={resolvedSearchParams}
            />
          )}
        </div>
      </div>
    </main>
  );
}
