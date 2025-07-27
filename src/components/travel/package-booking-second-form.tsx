"use client";

import React from "react";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { useFormContext } from "react-hook-form";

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
import { Delimiter, TagInput } from "@/components/ui/tag-input";
import { TravelPackageBookingFormValues } from "@/schemas/travel-schema";

type PackageBookingSecondFormProps = {
  handleChangePassengerDialog: (value: boolean) => void;
};

export function PackageBookingSecondForm({
  handleChangePassengerDialog,
}: PackageBookingSecondFormProps) {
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
                shape="rounded"
                variant="outline"
                delimiter={Delimiter.Enter}
                styleClasses={{
                  inlineTagsContainer: cn(
                    "px-1 py-1 shadow-xs border-input",
                    fieldState.invalid &&
                      "border-destructive ring-destructive/20 dark:ring-destructive/40"
                  ),
                  input: "shadow-none px-2 py-[3px]",
                  tag: {
                    body: "dark:bg-input/30 h-6.5",
                  },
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

      <FormField
        control={form.control}
        name="passengers"
        render={({ field, fieldState }) => (
          <FormItem className="w-full">
            <FormLabel>Passengers</FormLabel>
            <FormControl>
              <Button
                type="button"
                variant="outline"
                className="w-full pl-3 text-left font-normal hover:bg-background text-foreground hover:text-foreground justify-start"
                onClick={() => handleChangePassengerDialog(true)}
              >
                {field.value.adults.length} Adults,{" "}
                {field.value.children.length} Children,{" "}
                {field.value.infants.length} Infants
              </Button>
            </FormControl>
            {fieldState.error && (
              <p className="text-destructive text-sm">
                Please enter full name for all added passengers.
              </p>
            )}
          </FormItem>
        )}
      />
    </div>
  );
}
