"use client";

import React from "react";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { useFormContext } from "react-hook-form";

import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@workspace/ui/components/form";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@workspace/ui/components/popover";
import {
  TagsInput,
  TagsInputInput,
  TagsInputItem,
  TagsInputList,
} from "@workspace/ui/components/tags-input";
import { Input } from "@workspace/ui/components/input";
import { Button } from "@workspace/ui/components/button";
import { Calendar } from "@workspace/ui/components/calendar";

import { cn } from "@workspace/ui/lib/utils";
import { PackageBookingFormValues } from "@/schemas/package-booking-form";

type PackageBookingSecondFormProps = {
  handleChangePassengerDialog: (value: boolean) => void;
};

export function PackageBookingSecondForm({
  handleChangePassengerDialog,
}: PackageBookingSecondFormProps) {
  const form = useFormContext<PackageBookingFormValues>();

  return (
    <div className="grid grid-cols-1 gap-4 px-0.5">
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
        render={({ field }) => (
          <FormItem className="w-full">
            <FormLabel>Destination location</FormLabel>
            <TagsInput
              value={field.value}
              onValueChange={field.onChange}
              addOnPaste
              delimiter="Enter"
              className="w-full"
            >
              <FormControl>
                <TagsInputList>
                  {field.value.map((tag) => (
                    <TagsInputItem key={tag} value={tag}>
                      {tag}
                    </TagsInputItem>
                  ))}
                  <TagsInputInput placeholder="Enter location" />
                </TagsInputList>
              </FormControl>
            </TagsInput>
            <FormDescription>
              Type a location, then tap Enter or Done to add it.
            </FormDescription>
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
