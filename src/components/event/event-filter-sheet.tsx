"use client";

import React from "react";
import { format } from "date-fns";
import { useRouter } from "next/navigation";
import { CalendarIcon, SlidersHorizontalIcon } from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { eventCategories } from "@/constants/event/event-categories";

type EventFilterState = {
  keywords: string;
  location: string;
  category: string;
  date: Date | null;
};

type EventFilterSheetProps = {
  extractedSearchParams: {
    keywords: string;
    location: string;
    category: string;
    date: string;
  };
};

export function EventFilterSheet({
  extractedSearchParams,
}: EventFilterSheetProps) {
  const router = useRouter();
  const [filters, setFilters] = React.useState<EventFilterState>({
    keywords: extractedSearchParams.keywords,
    location: extractedSearchParams.location,
    category: extractedSearchParams.category,
    date: extractedSearchParams.date.length
      ? new Date(extractedSearchParams.date)
      : null,
  });

  function handleSearchEvents() {
    const params = new URLSearchParams();

    if (filters.keywords.length) {
      params.set("keywords", filters.keywords);
    }

    if (filters.location.length) {
      params.set("location", filters.location);
    }

    if (filters.category.length) {
      params.set("category", filters.category);
    }

    if (filters.date) {
      params.set("date", format(filters.date, "yyyy-MM-dd"));
    }

    router.push(`/events/search?${params.toString()}`);
  }

  function handleClearFilters() {
    setFilters({
      keywords: "",
      location: "",
      category: "",
      date: null,
    });
    router.push("/events/search");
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
            <Label>Name</Label>
            <Input
              name="keywords"
              placeholder="Enter keywords"
              value={filters.keywords}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, keywords: e.target.value }))
              }
            />
          </div>

          <div className="space-y-2">
            <Label>Location</Label>
            <Input
              name="location"
              placeholder="Enter location"
              value={filters.location}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, location: e.target.value }))
              }
            />
          </div>

          <div className="space-y-2">
            <Label>Category</Label>
            <Select
              value={filters.category}
              onValueChange={(value) =>
                setFilters((prev) => ({ ...prev, category: value }))
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {eventCategories.map((category) => {
                  return (
                    <SelectItem key={category.value} value={category.value}>
                      {category.value}
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full pl-3 text-left font-normal hover:bg-background text-foreground hover:text-foreground",
                    !filters.date &&
                      "text-muted-foreground hover:text-muted-foreground"
                  )}
                >
                  {filters.date ? (
                    format(filters.date, "PPP")
                  ) : (
                    <span>Select a date</span>
                  )}
                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={filters.date ?? undefined}
                  onSelect={(value) =>
                    setFilters((prev) => ({ ...prev, date: value ?? null }))
                  }
                  disabled={[{ before: new Date() }]}
                  autoFocus
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>

        <SheetFooter>
          <Button
            type="button"
            variant="default"
            className="w-full"
            onClick={handleSearchEvents}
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
