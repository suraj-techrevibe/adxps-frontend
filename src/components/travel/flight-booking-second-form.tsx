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
import { Button } from "@/components/ui/button";
import { TravelTypeEnum } from "@/types/travel";
import { Calendar } from "@/components/ui/calendar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { TravelFlightBookingFormValues } from "@/schemas/travel-schema";
import { AirportSearchInput } from "@/components/shared/airport-search-input";
import { ticketCategoryOptions } from "@/constants/travel/ticket-category-options";
import { travelTypeWithMulticityOptions } from "@/constants/travel/travel-type-options";
import { UpdateFlightPassengerDialog } from "@/components/travel/update-flight-passenger-dialog";

const flightSegmentInitialValue = {
  ticketCategory: "",
  departureLocation: "",
  destinationLocation: "",
  departureDate: null,
  passengers: {
    adults: [],
    children: [],
    infants: [],
  },
};

type FlightBookingSecondFormProps = {
  handleOpenPassengerDialog: (segmentIndex: number) => void;
};

export function FlightBookingSecondForm({
  handleOpenPassengerDialog,
}: FlightBookingSecondFormProps) {
  const form = useFormContext<TravelFlightBookingFormValues>();

  const {
    fields: segmentFields,
    append: appendSegment,
    remove: removeSegment,
  } = useFieldArray({
    name: "segments",
    control: form.control,
  });

  return (
    <ScrollArea className="h-auto lg:h-[428px]">
      <div className="grid grid-cols-1 gap-4">
        <FormField
          control={form.control}
          name="travelType"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Travel type</FormLabel>
              <Select
                onValueChange={(value) => {
                  const formValues = form.getValues();

                  if (value === TravelTypeEnum.MULTI_CITY) {
                    if (formValues.segments.length === 1) {
                      form.setValue("segments", [
                        ...formValues.segments,
                        flightSegmentInitialValue,
                      ]);
                    }
                  } else {
                    if (formValues.segments.length > 1) {
                      form.setValue(
                        "segments",
                        formValues.segments.slice(0, 1)
                      );
                    }
                  }

                  field.onChange(value);
                }}
                value={field.value}
              >
                <FormControl>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select an option" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {travelTypeWithMulticityOptions.map((option) => {
                    return (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        {segmentFields.map((field, index) => (
          <div key={index} className="grid grid-cols-1 gap-4">
            {form.watch("travelType") === TravelTypeEnum.MULTI_CITY && (
              <p className="text-sm font-medium">Flight {index + 1}</p>
            )}

            <FormField
              key={field.id}
              control={form.control}
              name={`segments.${index}.ticketCategory`}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Ticket category</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select an option" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {ticketCategoryOptions.map((option) => {
                        return (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name={`segments.${index}.departureLocation`}
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>Departure location</FormLabel>
                  <FormControl>
                    <AirportSearchInput
                      emptyMessage="Can't find your airport? Just type your city name — our agents will assist."
                      placeholder="Enter departure location"
                      value={field.value}
                      onValueChange={field.onChange}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name={`segments.${index}.destinationLocation`}
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>Destination location</FormLabel>
                  <FormControl>
                    <AirportSearchInput
                      emptyMessage="Can't find your airport? Just type your city name — our agents will assist."
                      placeholder="Enter destination location"
                      value={field.value}
                      onValueChange={field.onChange}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name={`segments.${index}.departureDate`}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Departure date</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full pl-3 text-left font-normal hover:bg-background text-foreground hover:text-foreground",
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
              name={`segments.${index}.passengers`}
              render={({ fieldState }) => (
                <FormItem className="w-full">
                  <FormLabel>Passengers</FormLabel>
                  <FormControl>
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full pl-3 text-left font-normal hover:bg-background text-foreground hover:text-foreground justify-start"
                      onClick={() => handleOpenPassengerDialog(index)}
                    >
                      {form.watch(`segments.${index}.passengers.adults`).length}{" "}
                      Adults,{" "}
                      {
                        form.watch(`segments.${index}.passengers.children`)
                          .length
                      }{" "}
                      Children,{" "}
                      {
                        form.watch(`segments.${index}.passengers.infants`)
                          .length
                      }{" "}
                      Infants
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
        ))}

        {form.watch("travelType") === TravelTypeEnum.MULTI_CITY && (
          <div className="flex gap-1">
            <Button
              size="sm"
              type="button"
              variant="outline"
              onClick={() => appendSegment(flightSegmentInitialValue)}
            >
              Add Flight
            </Button>
            <Button
              size="sm"
              type="button"
              variant="outline"
              className={`${segmentFields.length < 3 && "sr-only"}`}
              onClick={() => removeSegment(segmentFields.length - 1)}
            >
              Remove Flight
            </Button>
          </div>
        )}

        {form.watch("travelType") === TravelTypeEnum.RETURN && (
          <FormField
            control={form.control}
            name="returnDate"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Return date</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full pl-3 text-left font-normal hover:bg-background text-foreground hover:text-foreground",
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
        )}
      </div>
    </ScrollArea>
  );
}
