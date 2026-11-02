"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { SlidersHorizontalIcon } from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@workspace/ui/components/sheet";
import { Label } from "@workspace/ui/components/label";
import { Button } from "@workspace/ui/components/button";
import { Checkbox } from "@workspace/ui/components/checkbox";
import { SliderWithLabel } from "@workspace/ui/components/slider-with-label";

import { allCountries } from "@/constants/country-options";

type PackageFilterProps = {
  selectedCountries: string[];
  minDuration: number;
  maxDuration: number;
};

export function PackageFilterSheet({
  selectedCountries,
  minDuration,
  maxDuration,
}: PackageFilterProps) {
  const router = useRouter();
  const [filters, setFilters] = useState({
    countries: new Set(selectedCountries),
    duration: [minDuration, maxDuration],
  });

  function handleChangeCountry(value: string) {
    const updatedCountries = new Set(filters.countries);
    if (updatedCountries.has(value)) {
      updatedCountries.delete(value);
    } else {
      updatedCountries.add(value);
    }
    setFilters((prev) => ({ ...prev, countries: updatedCountries }));
  }

  function handleChangeDuration(value: number[]) {
    setFilters((prev) => ({ ...prev, duration: value }));
  }

  function handleSearchPackages() {
    const params = new URLSearchParams();

    if (filters.countries.size > 0) {
      params.set("country", Array.from(filters.countries).join(","));
    }

    if (filters.duration[0])
      params.set("minDuration", filters.duration[0].toString());

    if (filters.duration[1])
      params.set("maxDuration", filters.duration[1].toString());

    router.push(`/packages?${params.toString()}`);
  }

  function handleClearFilters() {
    setFilters({
      countries: new Set(),
      duration: [1, 30],
    });
    router.push("/packages");
  }

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="inline-flex lg:hidden">
          <SlidersHorizontalIcon className="size-4" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>Filters</SheetTitle>
        </SheetHeader>

        <div className="grid flex-1 auto-rows-min gap-6 px-4">
          <div className="space-y-2">
            <p className="text-base font-semibold">Country</p>
            <div className="flex flex-col gap-3">
              {allCountries.map((option) => {
                return (
                  <div key={option} className="flex items-center gap-2">
                    <Checkbox
                      checked={filters.countries.has(option)}
                      onCheckedChange={() => handleChangeCountry(option)}
                    />
                    <Label htmlFor={option} className="capitalize">
                      {option}
                    </Label>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-base font-semibold">Duration</p>
            <SliderWithLabel
              step={1}
              max={30}
              min={1}
              className="pt-7"
              value={filters.duration}
              onValueChange={handleChangeDuration}
            />
          </div>
        </div>

        <SheetFooter>
          <Button
            type="button"
            variant="default"
            className="w-full"
            onClick={handleSearchPackages}
          >
            Search
          </Button>
          <Button
            type="button"
            variant="outline"
            className="w-full"
            onClick={handleClearFilters}
          >
            Clear filters
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
