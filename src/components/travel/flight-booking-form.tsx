"use client";

import { useForm } from "react-hook-form";
import React, { useState, useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

import { Form } from "@/components/ui/form";
import {
  flightBookingFormSchema,
  FlightBookingFormValues,
  TicketCategoryEnum,
  TravelTypeEnum,
} from "@/schemas/travel-schema";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/shared/icons";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { FlightBookingFirstForm } from "@/components/travel/flight-booking-first-form";
import { FlightBookingThirdForm } from "@/components/travel/flight-booking-third-form";
import { FlightBookingSecondForm } from "@/components/travel/flight-booking-second-form";
import { travelFlightOptions } from "@/constants/travel/travel-flight-options";

type FlightBookingFormProps = {
  searchOptions: {
    travelType?: string;
    ticketCategory?: string;
    adults?: string;
    children?: string;
    infants?: string;
    departureLocation?: string;
    destinationLocation?: string;
    departureDate?: string;
    returnDate?: string;
  };
};

export function FlightBookingForm({ searchOptions }: FlightBookingFormProps) {
  const [activeTab, setActiveTab] = useState<string>("first");
  const [isFormSubmitted, setIsFormSubmitted] = useState<boolean>(false);
  const [isFormSubmitting, setIsFormSubmitting] = useState<boolean>(false);

  const form = useForm<FlightBookingFormValues>({
    mode: "onSubmit",
    resolver: zodResolver(flightBookingFormSchema),
    defaultValues: {
      firstName: "Ram",
      lastName: "Nepali",
      phone: "0412345678",
      email: "ram@gmail.com",
      travelType: "",
      ticketCategory: "",
      departureLocation: "",
      destinationLocation: "",
      departureDate: null,
      returnDate: null,
      passengers: {
        adults: [],
        children: [],
        infants: [],
      },
      notes: "",
      hasAgreed: false,
    },
  });

  async function handleBookFlight() {
    const formValues = form.getValues();
    console.log(formValues);
  }

  function handleBackButton() {
    switch (activeTab) {
      case "second":
        setActiveTab("first");
        break;

      case "third":
        setActiveTab("second");
        break;

      default:
        break;
    }
  }

  async function handleNextButton() {
    switch (activeTab) {
      case "first":
        const isFirstFormValid = await form.trigger([
          "firstName",
          "lastName",
          "phone",
          "email",
        ]);
        if (isFirstFormValid) {
          setActiveTab("second");
        }
        break;

      case "second":
        const isSecondFormValid = await form.trigger([
          "travelType",
          "ticketCategory",
          "departureLocation",
          "destinationLocation",
          "departureDate",
          "returnDate",
        ]);
        if (isSecondFormValid) {
          setActiveTab("third");
        }
        break;

      case "third":
        const isThirdFromValid = await form.trigger([
          "passengers",
          "notes",
          "hasAgreed",
        ]);
        if (isThirdFromValid) {
          handleBookFlight();
        }
        break;

      default:
        break;
    }
  }

  useEffect(() => {
    if (
      searchOptions.travelType &&
      Object.values(TravelTypeEnum).includes(
        searchOptions.travelType as TravelTypeEnum
      )
    ) {
      form.setValue("travelType", searchOptions.travelType);
    }

    if (
      searchOptions.ticketCategory &&
      Object.values(TicketCategoryEnum).includes(
        searchOptions.ticketCategory as TicketCategoryEnum
      )
    ) {
      form.setValue("ticketCategory", searchOptions.ticketCategory);
    }

    if (searchOptions.adults && !isNaN(Number(searchOptions.adults))) {
      form.setValue(
        "passengers.adults",
        Array(Number(searchOptions.adults) - 1).fill({
          fullName: "",
        })
      );
    }

    if (searchOptions.children && !isNaN(Number(searchOptions.children))) {
      form.setValue(
        "passengers.children",
        Array(Number(searchOptions.children)).fill({
          fullName: "",
        })
      );
    }

    if (searchOptions.infants && !isNaN(Number(searchOptions.infants))) {
      form.setValue(
        "passengers.infants",
        Array(Number(searchOptions.infants)).fill({
          fullName: "",
        })
      );
    }

    if (
      searchOptions.departureLocation &&
      travelFlightOptions.find(
        (option) => option.code === searchOptions.departureLocation
      )
    ) {
      form.setValue("departureLocation", searchOptions.departureLocation);
    }

    if (
      searchOptions.destinationLocation &&
      travelFlightOptions.find(
        (option) => option.code === searchOptions.destinationLocation
      )
    ) {
      form.setValue("destinationLocation", searchOptions.destinationLocation);
    }

    if (
      searchOptions.departureDate &&
      !isNaN(new Date(searchOptions.departureDate).getTime())
    ) {
      form.setValue("departureDate", new Date(searchOptions.departureDate));
    }

    if (
      searchOptions.returnDate &&
      !isNaN(new Date(searchOptions.returnDate).getTime())
    ) {
      form.setValue("returnDate", new Date(searchOptions.returnDate));
    }
  }, [searchOptions]);

  return (
    <Form {...form}>
      <form className="flex flex-col gap-6">
        <div>
          <h2 className="text-2xl font-bold">Book Flight</h2>
          <p className="text-sm text-muted-foreground">
            Enter your travel details to book your flight.
          </p>
        </div>

        <Tabs value={activeTab} className="w-full">
          <TabsContent value="first">
            <FlightBookingFirstForm />
          </TabsContent>

          <TabsContent value="second">
            <FlightBookingSecondForm />
          </TabsContent>

          <TabsContent value="third">
            <FlightBookingThirdForm />
          </TabsContent>
        </Tabs>

        <div className="flex justify-between">
          <Button
            type="button"
            variant="outline"
            disabled={activeTab === "first" || isFormSubmitting}
            onClick={handleBackButton}
            className="w-24"
          >
            <ChevronLeftIcon className="w-4 h-4" />
            Back
          </Button>
          <Button
            type="button"
            disabled={isFormSubmitting}
            onClick={handleNextButton}
            className="w-24"
          >
            {isFormSubmitting ? (
              <Icons.spinner className="w-4 h-4 animate-spin" />
            ) : (
              <>
                {activeTab === "third" ? "Submit" : "Next"}
                <ChevronRightIcon className="w-4 h-4" />
              </>
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
}
