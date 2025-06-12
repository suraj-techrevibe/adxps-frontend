"use client";

import React from "react";
import { format } from "date-fns";
import { useFormContext } from "react-hook-form";
import { CalendarIcon, CheckIcon } from "lucide-react";

import {
  FormControl,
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
  FlightBookingFormValues,
  TravelTypeEnum,
} from "@/schemas/travel-schema";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { travelTypeOptions } from "@/constants/travel/travel-type-options";
import { travelFlightOptions } from "@/constants/travel/travel-flight-options";
import { ticketCategoryOptions } from "@/constants/travel/ticket-category-options";

export function FlightBookingSecondForm() {
  const form = useFormContext<FlightBookingFormValues>();

  return (
    <div className="grid grid-cols-1 gap-4">
      <FormField
        control={form.control}
        name="travelType"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Travel type</FormLabel>
            <Select onValueChange={field.onChange} defaultValue={field.value}>
              <FormControl>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select an option" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {travelTypeOptions.map((option) => {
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
        name="ticketCategory"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Ticket category</FormLabel>
            <Select onValueChange={field.onChange} defaultValue={field.value}>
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
        name="departureLocation"
        render={({ field }) => (
          <FormItem className="w-full">
            <FormLabel>Departure location</FormLabel>
            <Popover>
              <PopoverTrigger asChild>
                <FormControl>
                  <Button
                    variant="outline"
                    role="combobox"
                    className={cn(
                      "justify-start",
                      !field.value && "text-muted-foreground"
                    )}
                  >
                    {field.value
                      ? travelFlightOptions.find(
                          (option) => option.code === field.value
                        )?.location
                      : "Select location"}
                  </Button>
                </FormControl>
              </PopoverTrigger>
              <PopoverContent align="start" className="w-[320px] p-0">
                <Command>
                  <CommandInput
                    placeholder="Search location..."
                    className="h-9"
                  />
                  <CommandList>
                    <CommandEmpty>No location found.</CommandEmpty>
                    <CommandGroup>
                      {travelFlightOptions.map((option) => (
                        <CommandItem
                          key={option.code}
                          value={option.code}
                          onSelect={() => {
                            form.setValue("departureLocation", option.code);
                          }}
                          className="flex justify-between items-center"
                        >
                          <div className="flex gap-2 items-center">
                            <CheckIcon
                              className={cn(
                                "ml-auto",
                                option.code === field.value
                                  ? "opacity-100"
                                  : "opacity-0"
                              )}
                            />
                            <div>
                              <p className="font-medium">{option.name}</p>
                              <p className="text-xs text-muted-foreground">
                                {option.location}
                              </p>
                            </div>
                          </div>

                          <p className="font-medium">{option.code}</p>
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>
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
            <Popover>
              <PopoverTrigger asChild>
                <FormControl>
                  <Button
                    variant="outline"
                    role="combobox"
                    className={cn(
                      "justify-start",
                      !field.value && "text-muted-foreground"
                    )}
                  >
                    {field.value
                      ? travelFlightOptions.find(
                          (location) => location.code === field.value
                        )?.location
                      : "Select location"}
                  </Button>
                </FormControl>
              </PopoverTrigger>
              <PopoverContent align="start" className="w-[320px] p-0">
                <Command>
                  <CommandInput
                    placeholder="Search location..."
                    className="h-9"
                  />
                  <CommandList>
                    <CommandEmpty>No location found.</CommandEmpty>
                    <CommandGroup>
                      {travelFlightOptions.map((option) => (
                        <CommandItem
                          key={option.code}
                          value={option.code}
                          onSelect={() => {
                            form.setValue("destinationLocation", option.code);
                          }}
                          className="flex justify-between items-center"
                        >
                          <div className="flex gap-2 items-center">
                            <CheckIcon
                              className={cn(
                                "ml-auto",
                                option.code === field.value
                                  ? "opacity-100"
                                  : "opacity-0"
                              )}
                            />
                            <div>
                              <p className="font-medium">{option.name}</p>
                              <p className="text-xs text-muted-foreground">
                                {option.location}
                              </p>
                            </div>
                          </div>

                          <p className="font-medium">{option.code}</p>
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>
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

      {form.watch("travelType") === TravelTypeEnum.TWO_WAY && (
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
      )}
    </div>
  );
}
