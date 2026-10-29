"use client";

import React from "react";
import { format } from "date-fns";
import { useRouter } from "next/navigation";
import { CalendarIcon } from "lucide-react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@workspace/ui/components/popover";
import { Label } from "@workspace/ui/components/label";
import { Input } from "@workspace/ui/components/input";
import { Button } from "@workspace/ui/components/button";
import { Calendar } from "@workspace/ui/components/calendar";
import { Card, CardContent, CardFooter } from "@workspace/ui/components/card";

import { cn } from "@workspace/ui/lib/utils";
import { categories } from "@/constants/categories";

type SearchFilterState = {
  keywords: string;
  location: string;
  category: string;
  date: Date | null;
  status: string;
  priceSort: string;
};

type SearchFilterProps = {
  extractedSearchParams: {
    keywords: string;
    location: string;
    category: string;
    dateFrom: string;
    status: string;
    priceSort: string;
  };
};

export function SearchFilter({ extractedSearchParams }: SearchFilterProps) {
  const router = useRouter();
  const [filters, setFilters] = React.useState<SearchFilterState>({
    keywords: extractedSearchParams.keywords,
    location: extractedSearchParams.location,
    category: extractedSearchParams.category,
    date: extractedSearchParams.dateFrom?.length
      ? new Date(extractedSearchParams.dateFrom)
      : null,
    status: extractedSearchParams.status || "upcoming",
    priceSort: extractedSearchParams.priceSort || "",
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
      params.set("dateFrom", format(filters.date, "yyyy-MM-dd"));
    }

    if (filters.status.length) {
      params.set("status", filters.status);
    }

    if (filters.priceSort.length) {
      params.set("priceSort", filters.priceSort);
    }

    router.push(`/search?${params.toString()}`);
  }

  function handleClearFilters() {
    setFilters({
      keywords: "",
      location: "",
      category: "",
      date: null,
      status: "upcoming",
      priceSort: "",
    });
    router.push("/search?status=upcoming");
  }

  return (
    <Card>
      <CardContent className="space-y-2">
        <h2 className="text-xl font-bold">Filters</h2>

        <div className="space-y-4">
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
                {categories.map((category) => {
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

           <div className="space-y-2">
             <Label>Sort by price</Label>
             <Select
               value={filters.priceSort}
               onValueChange={(value) =>
                 setFilters((prev) => ({ ...prev, priceSort: value }))
               }
             >
               <SelectTrigger className="w-full">
                 <SelectValue placeholder="Sort by price" />
               </SelectTrigger>
               <SelectContent>
                 <SelectItem value="asc">Low to High</SelectItem>
                 <SelectItem value="desc">High to Low</SelectItem>
               </SelectContent>
             </Select>
           </div>

           <div className="space-y-2">
             <Label>Status</Label>
             <Select
               value={filters.status}
               onValueChange={(value) =>
                 setFilters((prev) => ({ ...prev, status: value }))
               }
             >
               <SelectTrigger className="w-full">
                 <SelectValue placeholder="Select a status" />
               </SelectTrigger>
               <SelectContent>
                 <SelectItem value="upcoming">Upcoming</SelectItem>
                 <SelectItem value="past">Past</SelectItem>
               </SelectContent>
             </Select>
           </div>
         </div>
      </CardContent>

      <CardFooter className="flex flex-col gap-2">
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
      </CardFooter>
    </Card>
  );
}
