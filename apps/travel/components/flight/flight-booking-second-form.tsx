"use client";

import React from "react";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { useFieldArray, useFormContext } from "react-hook-form";

import {
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@workspace/ui/components/form";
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
import { Button } from "@workspace/ui/components/button";
import { Calendar } from "@workspace/ui/components/calendar";
import { ScrollArea } from "@workspace/ui/components/scroll-area";
import { FieldBox } from "@workspace/ui/components/field-box";
import { AirportSearchInput } from "@/components/shared/airport-search-input";

import { cn } from "@workspace/ui/lib/utils";
import { TravelTypeEnum } from "@workspace/types/travel";
import { FlightBookingFormValues } from "@/schemas/flight-booking-form";
import { ticketCategoryOptions } from "@/constants/ticket-category-options";
import { travelTypeWithMulticityOptions } from "@/constants/travel-type-options";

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
  const form = useFormContext<FlightBookingFormValues>();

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
      <div className="grid grid-cols-1 gap-4 px-0.5">
        <FormField
          control={form.control}
          name="travelType"
          render={({ field }) => (
            <FormItem>
              <FieldBox label="Travel type">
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

                    if (value !== TravelTypeEnum.RETURN) {
                      form.setValue("returnDate", null);
                    }

                    field.onChange(value);
                  }}
                  value={field.value}
                >
                  <FormControl>
                    <SelectTrigger className="w-full border-0 shadow-none p-0 h-auto focus:ring-0 focus-visible:ring-0">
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
              </FieldBox>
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
                  <FieldBox label="Ticket category">
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="w-full border-0 shadow-none p-0 h-auto focus:ring-0 focus-visible:ring-0">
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
                  </FieldBox>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name={`segments.${index}.departureLocation`}
              render={({ field }) => (
                <FormItem className="w-full">
                  <FieldBox label="Departure location">
                    <FormControl>
                      <AirportSearchInput
                        emptyMessage="Can't find your airport? Just type your city name — our agents will assist."
                        placeholder="Enter departure location"
                        value={field.value}
                        onValueChange={field.onChange}
                        className="border-0 shadow-none"
                      />
                    </FormControl>
                  </FieldBox>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name={`segments.${index}.destinationLocation`}
              render={({ field }) => (
                <FormItem className="w-full">
                  <FieldBox label="Destination location">
                    <FormControl>
                      <AirportSearchInput
                        emptyMessage="Can't find your airport? Just type your city name — our agents will assist."
                        placeholder="Enter destination location"
                        value={field.value}
                        onValueChange={field.onChange}
                        className="border-0 shadow-none"
                      />
                    </FormControl>
                  </FieldBox>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name={`segments.${index}.departureDate`}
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
              name={`segments.${index}.passengers`}
              render={({ fieldState }) => (
                <FormItem className="w-full">
                  <FieldBox label="Passengers">
                    <FormControl>
                      <Button
                        type="button"
                        variant="ghost"
                        className="w-full p-0 h-auto text-left font-normal justify-start hover:bg-transparent bg-transparent text-foreground"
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
                <FieldBox label="Return date">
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
        )}
      </div>
    </ScrollArea>
  );
}
