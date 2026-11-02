
"use client";

import {
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  MapPinIcon,
  MinusIcon,
  PlaneIcon,
  PlusIcon,
  UserIcon,
} from "lucide-react";
import React from "react";
import { format, startOfDay } from "date-fns";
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

const ticketTravelTypes = travelTypeOptions.filter(
  (option) => option.value !== TravelTypeEnum.MULTI_CITY
);

export function FlightBookingStarterForm() {
  const router = useRouter();
  const [isDatePickerOpen, setIsDatePickerOpen] = React.useState(false);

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

  function redirectToBooking(
    formValues: FlightBookingStarterFormValues,
    travelType = formValues.travelType
  ) {
    const searchParams = new URLSearchParams({
      travelType,
      ticketCategory: formValues.ticketCategory,
      adults: formValues.passengers.adults.toString(),
      children: formValues.passengers.children.toString(),
      infants: formValues.passengers.infants.toString(),
      departureLocation: formValues.departureLocation,
      destinationLocation: formValues.destinationLocation,
      departureDate: formValues.date.from!.toDateString(),
      ...(travelType === TravelTypeEnum.RETURN &&
        !!formValues.date.to && {
          returnDate: formValues.date.to.toDateString(),
        }),
    });

    router.push(`/book-flight?${searchParams.toString()}`);
  }

  function handleFormSubmit(formValues: FlightBookingStarterFormValues) {
    if (
      formValues.travelType === TravelTypeEnum.RETURN &&
      !formValues.date.to
    ) {
      form.setError("date", {
        type: "manual",
        message: "Please select a return date.",
      });
      setIsDatePickerOpen(true);
      return;
    }

    redirectToBooking(formValues);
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
                        type="button"
                        size="sm"
                        variant="ghost"
                        className="font-normal underline"
                      >
                        {
                          ticketTravelTypes.find(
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
                    {ticketTravelTypes.map((option) => (
                      <Button
                        key={option.value}
                        type="button"
                        size="sm"
                        variant="ghost"
                        className="justify-between font-normal"
                        onClick={() => {
                          field.onChange(option.value);
                          form.clearErrors("date");

                          if (option.value === TravelTypeEnum.ONE_WAY) {
                            form.setValue("date", {
                              from: form.getValues("date.from"),
                              to: null,
                            });
                          }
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
                    ))}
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
                        type="button"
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
                          type="button"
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
                          type="button"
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

                    <Separator />

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">Children</p>
                        <p className="text-sm text-muted-foreground">
                          (2 - 11 years)
                        </p>
                      </div>

                      <div className="flex items-center gap-4">
                        <Button
                          type="button"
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
                          type="button"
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

                    <Separator />

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">Infants</p>
                        <p className="text-sm text-muted-foreground">
                          (under 2 years)
                        </p>
                      </div>

                      <div className="flex items-center gap-4">
                        <Button
                          type="button"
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
                          type="button"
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
                    {ticketCategoryOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <FormField
            control={form.control}
            name="departureLocation"
            render={({ field }) => (
              <FormItem className="w-full">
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
              <FormItem className="w-full">
                <FormControl>
                  <AirportSearchInput
                    emptyMessage="Can't find your airport? Just type your city name — our agents will assist."
                    placeholder="Where to?"
                    value={field.value}
                    onValueChange={field.onChange}
                    icon={MapPinIcon}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="date"
          render={({ field }) => (
            <FormItem className="w-full sm:w-1/2">
              <Popover
                open={isDatePickerOpen}
                onOpenChange={setIsDatePickerOpen}
              >
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      type="button"
                      variant="outline"
                      className={cn(
                        "w-full pl-3 text-left font-normal justify-start",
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
                        ) : form.watch("travelType") === TravelTypeEnum.RETURN ? (
                          <>
                            {format(field.value.from, "LLL dd, y")} -{" "}
                            <span className="text-muted-foreground">
                              Select return date
                            </span>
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
                  {form.watch("travelType") === TravelTypeEnum.ONE_WAY ? (
                    <Calendar
                      mode="single"
                      selected={field.value?.from ?? undefined}
                      onSelect={(value) => {
                        field.onChange({
                          from: value,
                          to: null,
                        });
                        form.clearErrors("date");
                        setIsDatePickerOpen(false);
                      }}
                      disabled={(date) => date < startOfDay(new Date())}
                      autoFocus
                    />
                  ) : (
                    <Calendar
                      mode="range"
                      min={1}
                      selected={{
                        from: field.value.from ?? undefined,
                        to: field.value.to ?? undefined,
                      }}
                      onSelect={(value) => {
                        field.onChange({
                          from: value?.from ?? null,
                          to: value?.to ?? null,
                        });

                        if (value?.to) {
                          form.clearErrors("date");
                          setIsDatePickerOpen(false);
                        }
                      }}
                      footer={
                        field.value.from && !field.value.to ? (
                          <p className="px-3 pb-2 text-sm font-medium text-muted-foreground">
                            Select return date
                          </p>
                        ) : undefined
                      }
                      disabled={(date) => date < startOfDay(new Date())}
                      autoFocus
                    />
                  )}
                </PopoverContent>
              </Popover>

              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex min-w-0 flex-col items-start gap-2">
            <Button
              type="submit"
              className="bg-[#F97316] hover:bg-[#ea6c0a] text-white rounded-full px-6"
            >
              Flight Enquiry
            </Button>

            <p className="max-w-[340px] text-xs leading-relaxed text-[#2A2662]/60">
              Our travel specialists will help you find the best available
              flights and fares for your journey.
            </p>
          </div>

          <span className="flex shrink-0 items-center gap-1.5 text-sm text-[#2A2662]/50 sm:pt-2">
            <UserIcon className="h-4 w-4 shrink-0" />
            Need some help?
          </span>
        </div>
      </form>
    </Form>
  );
}
