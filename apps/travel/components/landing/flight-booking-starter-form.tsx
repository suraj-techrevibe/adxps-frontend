"use client";

import {
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  MapPinIcon,
  MinusIcon,
  PlaneIcon,
  PlusIcon,
} from "lucide-react";
import React from "react";
import Link from "next/link";
import { format } from "date-fns";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Form,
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
import { Separator } from "@workspace/ui/components/separator";
import { AirportSearchInput } from "@/components/shared/airport-search-input";

import { cn } from "@workspace/ui/lib/utils";
import {
  flightBookingStarterFormSchema,
  FlightBookingStarterFormValues,
} from "@/schemas/flight-booking-starter-form";
import { travelTypeOptions } from "@/constants/travel-type-options";
import { ticketCategoryOptions } from "@/constants/ticket-category-options";
import { TicketCategoryEnum, TravelTypeEnum } from "@workspace/types/travel";

export function FlightBookingStarterForm() {
  const router = useRouter();

  const form = useForm<FlightBookingStarterFormValues>({
    resolver: zodResolver(flightBookingStarterFormSchema),
    defaultValues: {
      travelType: TravelTypeEnum.RETURN,
      ticketCategory: TicketCategoryEnum.ECONOMY,
      passengers: {
        adults: 1,
        children: 0,
        infants: 0,
      },
      departureLocation: "",
      destinationLocation: "",
      date: {
        from: null,
        to: null,
      },
    },
  });

  function handleFormSubmit(formValues: FlightBookingStarterFormValues) {
    const searchParams = new URLSearchParams({
      travelType: formValues.travelType,
      ticketCategory: formValues.ticketCategory,
      adults: formValues.passengers.adults.toString(),
      children: formValues.passengers.children.toString(),
      infants: formValues.passengers.infants.toString(),
      departureLocation: formValues.departureLocation,
      destinationLocation: formValues.destinationLocation,
      departureDate: formValues.date.from!.toDateString(),
      ...(formValues.travelType === TravelTypeEnum.RETURN &&
        !!formValues.date.to && {
          returnDate: formValues.date.to.toDateString(),
        }),
    });
    const queryString = searchParams.toString();
    router.push(`/book-flight?${queryString}`);
  }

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
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="font-normal underline"
                      >
                        {
                          travelTypeOptions.find(
                            (option) => option.value === field.value
                          )?.label
                        }
                        <ChevronDownIcon className="text-muted-foreground/50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>

                  <PopoverContent
                    align="start"
                    className="w-[160px] flex flex-col gap-1 p-1"
                  >
                    {travelTypeOptions.map((option) => {
                      return (
                        <Button
                          key={option.value}
                          size="sm"
                          variant="ghost"
                          className="justify-between font-normal"
                          onClick={() => {
                            field.onChange(option.value);
                          }}
                        >
                          {option.label}
                          <CheckIcon
                            className={cn(
                              "size-4 opacity-0",
                              field.value === option.value && "opacity-100"
                            )}
                          />
                        </Button>
                      );
                    })}
                    <Separator />
                    <Link
                      prefetch={false}
                      href={`/travel/book-flight?travelType=${TravelTypeEnum.MULTI_CITY}`}
                    >
                      <Button
                        size="sm"
                        variant="ghost"
                        className="justify-between font-normal w-full"
                      >
                        Multi City
                        <ChevronRightIcon className="size-4" />
                      </Button>
                    </Link>
                  </PopoverContent>
                </Popover>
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
                        {field.value.adults +
                          field.value.children +
                          field.value.infants}{" "}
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
                      <div>
                        <p className="text-sm font-medium">Adults</p>
                        <p className="text-sm text-muted-foreground">
                          (over 11 years)
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <Button
                          size="icon"
                          variant="outline"
                          disabled={field.value.adults <= 1}
                          onClick={() => {
                            field.onChange({
                              ...field.value,
                              adults: field.value.adults - 1,
                            });
                          }}
                        >
                          <MinusIcon />
                        </Button>
                        <p>{field.value.adults}</p>
                        <Button
                          size="icon"
                          variant="outline"
                          onClick={() => {
                            field.onChange({
                              ...field.value,
                              adults: field.value.adults + 1,
                            });
                          }}
                        >
                          <PlusIcon />
                        </Button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">Children</p>
                        <p className="text-sm text-muted-foreground">
                          (2 - 11 years)
                        </p>
                      </div>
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
                      <div>
                        <p className="text-sm font-medium">Infants</p>
                        <p className="text-sm text-muted-foreground">
                          (under 2 years)
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <Button
                          size="icon"
                          variant="outline"
                          disabled={field.value.infants <= 0}
                          onClick={() => {
                            field.onChange({
                              ...field.value,
                              infants: field.value.infants - 1,
                            });
                          }}
                        >
                          <MinusIcon />
                        </Button>
                        <p>{field.value.infants}</p>
                        <Button
                          size="icon"
                          variant="outline"
                          onClick={() => {
                            field.onChange({
                              ...field.value,
                              infants: field.value.infants + 1,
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
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger
                      size="sm"
                      className="border-none shadow-none bg-transparent dark:bg-transparent hover:bg-accent dark:hover:bg-accent/50 hover:text-accent-foreground underline"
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
                <FormControl>
                  <AirportSearchInput
                    emptyMessage="Can't find your airport? Just type your city name — our agents will assist."
                    placeholder="Where from?"
                    value={field.value}
                    onValueChange={field.onChange}
                    icon={PlaneIcon}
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
              <FormItem className="flex-1 w-full">
                <Popover>
                  <FormControl>
                    <AirportSearchInput
                      emptyMessage="Can't find your airport? Just type your city name — our agents will assist."
                      placeholder="Where to?"
                      value={field.value}
                      onValueChange={field.onChange}
                      icon={MapPinIcon}
                    />
                  </FormControl>
                </Popover>
                <FormMessage />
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
                          !field.value.from && "text-muted-foreground"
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
                      mode={
                        (form.watch("travelType") === TravelTypeEnum.ONE_WAY
                          ? "single"
                          : "range") as any
                      }
                      selected={
                        form.watch("travelType") === TravelTypeEnum.ONE_WAY
                          ? (field.value?.from ?? undefined)
                          : {
                              from: field.value.from ?? undefined,
                              to: field.value.to ?? undefined,
                            }
                      }
                      onSelect={(
                        value:
                          | Date
                          | {
                              from: Date | undefined;
                              to?: Date | undefined;
                            }
                      ) => {
                        if (
                          form.watch("travelType") === TravelTypeEnum.ONE_WAY
                        ) {
                          field.onChange({
                            from: value,
                            to: undefined,
                          });
                        } else {
                          field.onChange(value);
                        }
                      }}
                      disabled={(date) => date < new Date()}
                      autoFocus
                    />
                  </PopoverContent>
                </Popover>
                <FormMessage />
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
