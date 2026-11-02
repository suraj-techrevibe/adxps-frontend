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
import { FieldBox } from "@workspace/ui/components/field-box";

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
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 px-0.5">
      <FormField
        control={form.control}
        name="packageName"
        render={({ field }) => (
          <FormItem className="w-full">
            <FieldBox label="Package name">
              <FormControl>
                <Input
                  placeholder="Enter package name"
                  {...field}
                  className="border-0 shadow-none p-0 h-auto focus-visible:ring-0 bg-transparent"
                />
              </FormControl>
            </FieldBox>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="duration"
        render={({ field }) => (
          <FormItem className="w-full">
            <FieldBox label="Duration">
              <FormControl>
                <Input
                  type="number"
                  placeholder="Enter duration in days"
                  {...field}
                  className="border-0 shadow-none p-0 h-auto focus-visible:ring-0 bg-transparent"
                />
              </FormControl>
            </FieldBox>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="destinationLocation"
        render={({ field }) => (
          <FormItem className="md:col-span-2">
            <FieldBox label="Destination location">
              <TagsInput
                value={field.value}
                onValueChange={field.onChange}
                addOnPaste
                delimiter="Enter"
                className="w-full"
              >
                <FormControl>
                  <TagsInputList className="border-0 shadow-none p-0">
                    {field.value.map((tag) => (
                      <TagsInputItem key={tag} value={tag}>
                        {tag}
                      </TagsInputItem>
                    ))}
                    <TagsInputInput placeholder="Enter location" />
                  </TagsInputList>
                </FormControl>
              </TagsInput>
            </FieldBox>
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
            <FieldBox label="Departure date">
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant="ghost"
                      className={cn(
                        "w-full p-0 h-auto text-left font-normal justify-start hover:bg-transparent bg-transparent",
                        !field.value && "text-muted-foreground"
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
            </FieldBox>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="passengers"
        render={({ field, fieldState }) => (
          <FormItem className="w-full">
            <FieldBox label="Passengers">
              <FormControl>
                <Button
                  type="button"
                  variant="ghost"
                  className="w-full p-0 h-auto text-left font-normal justify-start hover:bg-transparent bg-transparent text-foreground"
                  onClick={() => handleChangePassengerDialog(true)}
                >
                  {field.value.adults.length} Adults,{" "}
                  {field.value.children.length} Children,{" "}
                  {field.value.infants.length} Infants
                </Button>
              </FormControl>
            </FieldBox>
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
