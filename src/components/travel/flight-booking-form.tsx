"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

import { Form } from "@/components/ui/form";
import {
  flightBookingFormSchema,
  FlightBookingFormValues,
} from "@/schemas/travel-schema";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/shared/icons";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { FlightBookingFirstForm } from "@/components/travel/flight-booking-first-form";
import { FlightBookingThirdForm } from "@/components/travel/flight-booking-third-form";
import { FlightBookingSecondForm } from "@/components/travel/flight-booking-second-form";

export function FlightBookingForm() {
  const [activeTab, setActiveTab] = useState<string>("first");
  const [isFormSubmitted, setIsFormSubmitted] = useState<boolean>(false);
  const [isFormSubmitting, setIsFormSubmitting] = useState<boolean>(false);

  const form = useForm<FlightBookingFormValues>({
    mode: "onSubmit",
    resolver: zodResolver(flightBookingFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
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
