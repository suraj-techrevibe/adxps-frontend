"use client";

import React from "react";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { useFormContext } from "react-hook-form";
import { Delimiter, Tag, TagInput } from "emblor";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { TravelPackageBookingFormValues } from "@/schemas/travel-schema";
import { UpdateFlightPassengerDialog } from "@/components/travel/update-package-passenger-dialog";

export function PackageBookingSecondForm() {
  const [activeTagIndex, setActiveTagIndex] = React.useState<number | null>(
    null
  );

  const form = useFormContext<TravelPackageBookingFormValues>();

  return (
    <div className="grid grid-cols-1 gap-4">
      <FormField
        control={form.control}
        name="packageName"
        render={({ field }) => (
          <FormItem className="w-full">
            <FormLabel>Package name</FormLabel>
            <FormControl>
              <Input placeholder="Enter location" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="duration"
        render={({ field }) => (
          <FormItem className="w-full">
            <FormLabel>Duration</FormLabel>
            <FormControl>
              <Input
                type="number"
                placeholder="Enter duration in days"
                {...field}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="destinationLocation"
        render={({ field, fieldState }) => (
          <FormItem className="w-full">
            <FormLabel>Destination location</FormLabel>
            <FormControl>
              <TagInput
                ref={field.ref}
                onBlur={field.onBlur}
                tags={field.value}
                setTags={field.onChange}
                activeTagIndex={activeTagIndex}
                setActiveTagIndex={setActiveTagIndex}
                maxTags={5}
                variant="outline"
                shape="rounded"
                delimiter={Delimiter.Enter}
                inlineTags={false}
                inputFieldPosition="top"
                styleClasses={{
                  input: cn(
                    "shadow-xs border-input",
                    fieldState.invalid &&
                      "border-destructive ring-destructive/20 dark:ring-destructive/40"
                  ),
                }}
                placeholder="Enter location"
                placeholderWhenFull="Maximum of 5 locations reached"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="departureDate"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Departure date</FormLabel>
            <Popover>
              <PopoverTrigger asChild>
                <FormControl>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full pl-3 text-left font-normal hover:bg-background",
                      !field.value &&
                        "text-muted-foreground hover:text-muted-foreground"
                    )}
                  >
                    {field.value ? (
                      format(field.value, "PPP")
                    ) : (
                      <span>Select a date</span>
                    )}
                    <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                  </Button>
                </FormControl>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={field.value ?? undefined}
                  onSelect={field.onChange}
                  disabled={(date) => date < new Date()}
                  autoFocus
                />
              </PopoverContent>
            </Popover>
            <FormMessage />
          </FormItem>
        )}
      />

      <UpdateFlightPassengerDialog />
    </div>
  );
}
