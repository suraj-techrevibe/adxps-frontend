"use client";

import {
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  MapPinIcon,
  MinusIcon,
  PlaneIcon,
  PlusIcon,
} from "lucide-react";
import React from "react";
import { format } from "date-fns";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { DateRange } from "react-day-picker";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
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
import { travelTypeOptions } from "@/constants/travel/travel-type-options";
import { travelFlightOptions } from "@/constants/travel/travel-flight-options";
import { ticketCategoryOptions } from "@/constants/travel/ticket-category-options";

export function TravelHeroForm() {
  const router = useRouter();

  const form = useForm<TravelHeroFormValues>({
    resolver: zodResolver(travelHeroFormSchema),
    defaultValues: {
      travelType: TravelTypeEnum.ONE_WAY,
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

  function handleFormSubmit(formValues: TravelHeroFormValues) {
    const searchParams = new URLSearchParams({
      travelType: formValues.travelType,
      ticketCategory: formValues.ticketCategory,
      adults: formValues.passengers.adults.toString(),
      children: formValues.passengers.children.toString(),
      infants: formValues.passengers.infants.toString(),
      departureLocation: formValues.departureLocation,
      destinationLocation: formValues.destinationLocation,
      departureDate: formValues.date.from!.toDateString(),
      ...(formValues.travelType === TravelTypeEnum.TWO_WAY &&
        !!formValues.date.to && {
          returnDate: formValues.date.to.toDateString(),
        }),
    });
    const queryString = searchParams.toString();
    router.push(`/travel/book-flight?${queryString}`);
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
                <Select
                  onValueChange={(value: string) => {
                    field.onChange(value);
                    form.setValue("date.to", null);
                  }}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger
                      size="sm"
                      className="border-none shadow-none bg-transparent dark:bg-transparent hover:bg-accent dark:hover:bg-accent/50 hover:text-accent-foreground underline"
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
                        <p className="font-medium">Adults</p>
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
                        <p className="font-medium">Children</p>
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
                        <p className="font-medium">Infants</p>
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
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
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
                          ? travelFlightOptions.find(
                              (option) => option.code === field.value
                            )?.location
                          : "Where from?"}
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
                          ? travelFlightOptions.find(
                              (location) => location.code === field.value
                            )?.location
                          : "Where to?"}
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
                                form.setValue(
                                  "destinationLocation",
                                  option.code
                                );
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
                      mode={
                        (form.watch("travelType") === TravelTypeEnum.ONE_WAY
                          ? "single"
                          : "range") as any
                      }
                      selected={
                        form.watch("travelType") === TravelTypeEnum.ONE_WAY
                          ? field.value?.from ?? undefined
                          : {
                              from: field.value.from ?? undefined,
                              to: field.value.to ?? undefined,
                            }
                      }
                      onSelect={(value: Date | DateRange) => {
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
