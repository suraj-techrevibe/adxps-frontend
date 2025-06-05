"use client";

import React from "react";
import { format } from "date-fns";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  MapPinIcon,
  MinusIcon,
  PlaneIcon,
  PlusIcon,
} from "lucide-react";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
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
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  TicketCategoryEnum,
  travelHeroFormSchema,
  TravelHeroFormValues,
  TravelTypeEnum,
} from "@/schemas/travel-schema";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { travelLocations } from "@/constants/travel/travel-locations";
import { travelTypeOptions } from "@/constants/travel/travel-type-options";
import { ticketCategoryOptions } from "@/constants/travel/ticket-category-options";

export function TravelHeroForm() {
  const form = useForm<TravelHeroFormValues>({
    resolver: zodResolver(travelHeroFormSchema),
    defaultValues: {
      travelType: TravelTypeEnum.ONE_WAY,
      ticketCategory: TicketCategoryEnum.ECONOMY,
      passengers: {
        adult: 1,
        children: 0,
        infant: 0,
      },
      departureLocation: "",
      destinationLocation: "",
    },
  });

  function handleFormSubmit() {}

  return (
    <Form {...form}>
      <form
        className="flex flex-col gap-4"
        onSubmit={form.handleSubmit(handleFormSubmit)}
      >
        <div className="flex gap-1 flex-nowrap overflow-x-auto hide-scrollbar">
          <FormField
            control={form.control}
            name="travelType"
            render={({ field }) => (
              <FormItem>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger
                      size="sm"
                      className="border-none shadow-none hover:bg-accent underline"
                    >
                      <SelectValue placeholder="Select" />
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
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="passengers"
            render={({ field }) => (
              <FormItem>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="font-normal underline"
                      >
                        {field.value.adult +
                          field.value.children +
                          field.value.infant}{" "}
                        traveler
                        <ChevronDownIcon className="text-muted-foreground/50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent
                    align="start"
                    className="w-[300px] flex flex-col gap-3"
                  >
                    <div className="flex items-center justify-between">
                      <p>Adults</p>
                      <div className="flex items-center gap-4">
                        <Button
                          size="icon"
                          variant="outline"
                          disabled={field.value.adult <= 1}
                          onClick={() => {
                            field.onChange({
                              ...field.value,
                              adult: field.value.adult - 1,
                            });
                          }}
                        >
                          <MinusIcon />
                        </Button>
                        <p>{field.value.adult}</p>
                        <Button
                          size="icon"
                          variant="outline"
                          onClick={() => {
                            field.onChange({
                              ...field.value,
                              adult: field.value.adult + 1,
                            });
                          }}
                        >
                          <PlusIcon />
                        </Button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <p>Children</p>
                      <div className="flex items-center gap-4">
                        <Button
                          size="icon"
                          variant="outline"
                          disabled={field.value.children <= 0}
                          onClick={() => {
                            field.onChange({
                              ...field.value,
                              children: field.value.children - 1,
                            });
                          }}
                        >
                          <MinusIcon />
                        </Button>
                        <p>{field.value.children}</p>
                        <Button
                          size="icon"
                          variant="outline"
                          onClick={() => {
                            field.onChange({
                              ...field.value,
                              children: field.value.children + 1,
                            });
                          }}
                        >
                          <PlusIcon />
                        </Button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <p>Infants</p>
                      <div className="flex items-center gap-4">
                        <Button
                          size="icon"
                          variant="outline"
                          disabled={field.value.infant <= 0}
                          onClick={() => {
                            field.onChange({
                              ...field.value,
                              infant: field.value.infant - 1,
                            });
                          }}
                        >
                          <MinusIcon />
                        </Button>
                        <p>{field.value.infant}</p>
                        <Button
                          size="icon"
                          variant="outline"
                          onClick={() => {
                            field.onChange({
                              ...field.value,
                              infant: field.value.infant + 1,
                            });
                          }}
                        >
                          <PlusIcon />
                        </Button>
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="ticketCategory"
            render={({ field }) => (
              <FormItem>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger
                      size="sm"
                      className="border-none shadow-none hover:bg-accent underline"
                    >
                      <SelectValue placeholder="Select" />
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
              </FormItem>
            )}
          />
        </div>

        <div className="flex flex-col md:flex-row gap-3 items-start">
          <FormField
            control={form.control}
            name="departureLocation"
            render={({ field }) => (
              <FormItem className="flex-1 w-full">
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
                        <PlaneIcon className="opacity-50" />
                        {field.value
                          ? travelLocations.find(
                              (location) => location.value === field.value
                            )?.label
                          : "Where from?"}
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent align="start" className="w-[240px] p-0">
                    <Command>
                      <CommandInput
                        placeholder="Search location..."
                        className="h-9"
                      />
                      <CommandList>
                        <CommandEmpty>No location found.</CommandEmpty>
                        <CommandGroup>
                          {travelLocations.map((location) => (
                            <CommandItem
                              value={location.label}
                              key={location.value}
                              onSelect={() => {
                                form.setValue(
                                  "departureLocation",
                                  location.value
                                );
                              }}
                            >
                              {location.label}
                              <CheckIcon
                                className={cn(
                                  "ml-auto",
                                  location.value === field.value
                                    ? "opacity-100"
                                    : "opacity-0"
                                )}
                              />
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="destinationLocation"
            render={({ field }) => (
              <FormItem className="flex-1 w-full">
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
                        <MapPinIcon className="opacity-50" />
                        {field.value
                          ? travelLocations.find(
                              (location) => location.value === field.value
                            )?.label
                          : "Where to?"}
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent align="start" className="w-[240px] p-0">
                    <Command>
                      <CommandInput
                        placeholder="Search location..."
                        className="h-9"
                      />
                      <CommandList>
                        <CommandEmpty>No location found.</CommandEmpty>
                        <CommandGroup>
                          {travelLocations.map((location) => (
                            <CommandItem
                              value={location.label}
                              key={location.value}
                              onSelect={() => {
                                form.setValue(
                                  "destinationLocation",
                                  location.value
                                );
                              }}
                            >
                              {location.label}
                              <CheckIcon
                                className={cn(
                                  "ml-auto",
                                  location.value === field.value
                                    ? "opacity-100"
                                    : "opacity-0"
                                )}
                              />
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="date"
            render={({ field }) => (
              <FormItem className="flex-1 w-full">
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant="outline"
                        className={cn(
                          "pl-3 text-left font-normal justify-start",
                          !field.value && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="h-4 w-4 opacity-50" />

                        {field.value?.from ? (
                          field.value?.to ? (
                            <>
                              {format(field.value.from, "LLL dd, y")} -{" "}
                              {format(field.value.to, "LLL dd, y")}
                            </>
                          ) : (
                            format(field.value.from, "LLL dd, y")
                          )
                        ) : (
                          <span>Select date</span>
                        )}
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="range"
                      selected={field.value}
                      onSelect={field.onChange}
                      disabled={(date) => date < new Date()}
                      autoFocus
                    />
                  </PopoverContent>
                </Popover>
              </FormItem>
            )}
          />

          <Button type="submit" className="w-full md:w-auto">
            Book flight
          </Button>
        </div>
      </form>
    </Form>
  );
}
