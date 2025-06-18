"use client";

import React from "react";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { useFieldArray, useFormContext } from "react-hook-form";

import {
  FormControl,
  FormDescription,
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

export function PackageBookingSecondForm() {
  const form = useFormContext<TravelPackageBookingFormValues>();

  const {
    fields: adultFields,
    append: adultAppend,
    remove: adultRemove,
  } = useFieldArray({
    name: "passengers.adults",
    control: form.control,
  });
  const {
    fields: childrenFields,
    append: childrenAppend,
    remove: childrenRemove,
  } = useFieldArray({
    name: "passengers.children",
    control: form.control,
  });
  const {
    fields: infantFields,
    append: infantAppend,
    remove: infantRemove,
  } = useFieldArray({
    name: "passengers.infants",
    control: form.control,
  });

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
        render={({ field }) => (
          <FormItem className="w-full">
            <FormLabel>Destination location</FormLabel>
            <FormControl>
              <Input placeholder="Enter location" {...field} />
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

      <div className="space-y-2">
        <div className="flex flex-col gap-0.5">
          <FormLabel>Total adults</FormLabel>
          <FormDescription>
            List all other adults excluding yourself
          </FormDescription>
        </div>

        {adultFields.map((field, index) => (
          <FormField
            control={form.control}
            key={field.id}
            name={`passengers.adults.${index}.fullName`}
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    {...field}
                    className="w-full"
                    placeholder="Enter full name"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        ))}

        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => adultAppend({ fullName: "" })}
          >
            Add
          </Button>
          {
            <Button
              type="button"
              variant="outline"
              size="sm"
              className={`${adultFields.length < 1 && "sr-only"}`}
              onClick={() => adultRemove(adultFields.length - 1)}
            >
              Remove
            </Button>
          }
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex flex-col gap-0.5">
          <FormLabel>Total children</FormLabel>
          <FormDescription>
            List children aged 2–11, if there are any
          </FormDescription>
        </div>

        {childrenFields.map((field, index) => (
          <FormField
            control={form.control}
            key={field.id}
            name={`passengers.children.${index}.fullName`}
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    {...field}
                    className="w-full"
                    placeholder="Enter full name"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        ))}

        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => childrenAppend({ fullName: "" })}
          >
            Add
          </Button>
          {
            <Button
              type="button"
              variant="outline"
              size="sm"
              className={`${childrenFields.length < 1 && "sr-only"}`}
              onClick={() => childrenRemove(adultFields.length - 1)}
            >
              Remove
            </Button>
          }
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex flex-col gap-0.5">
          <FormLabel>Total infants</FormLabel>
          <FormDescription>
            List infants aged under 2 years, if there are any
          </FormDescription>
        </div>

        {infantFields.map((field, index) => (
          <FormField
            control={form.control}
            key={field.id}
            name={`passengers.infants.${index}.fullName`}
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    {...field}
                    className="w-full"
                    placeholder="Enter full name"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        ))}

        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => infantAppend({ fullName: "" })}
          >
            Add
          </Button>
          {
            <Button
              type="button"
              variant="outline"
              size="sm"
              className={`${infantFields.length < 1 && "sr-only"}`}
              onClick={() => infantRemove(adultFields.length - 1)}
            >
              Remove
            </Button>
          }
        </div>
      </div>
    </div>
  );
}
