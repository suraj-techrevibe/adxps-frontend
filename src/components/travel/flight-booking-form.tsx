"use client";

import {
  ChevronLeftIcon,
  ChevronRightIcon,
  PartyPopperIcon,
} from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { format } from "date-fns";
import { useForm } from "react-hook-form";
import React, { useState, useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  travelFlightBookingFormSchema,
  TravelFlightBookingFormValues,
  TicketCategoryEnum,
  TravelTypeEnum,
  TravelFlightBookingCreatePayload,
} from "@/schemas/travel-schema";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/shared/icons";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { createTravelFlightBooking } from "@/services/travel-service";
import { FlightBookingFirstForm } from "@/components/travel/flight-booking-first-form";
import { FlightBookingThirdForm } from "@/components/travel/flight-booking-third-form";
import { FlightBookingSecondForm } from "@/components/travel/flight-booking-second-form";

type TravelFlightBookingFormProps = {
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

export function FlightBookingForm({
  searchOptions,
}: TravelFlightBookingFormProps) {
  const [activeTab, setActiveTab] = useState<string>("first");
  const [isFormSubmitted, setIsFormSubmitted] = useState<boolean>(false);
  const [isFormSubmitting, setIsFormSubmitting] = useState<boolean>(false);

  const form = useForm<TravelFlightBookingFormValues>({
    mode: "onSubmit",
    resolver: zodResolver(travelFlightBookingFormSchema),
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
    try {
      const formValues = form.getValues();
      const payload: TravelFlightBookingCreatePayload = {
        firstName: formValues.firstName,
        lastName: formValues.lastName,
        phone: formValues.phone,
        email: formValues.email,
        travelType: formValues.travelType,
        ticketCategory: formValues.ticketCategory,
        departureLocation: formValues.departureLocation,
        destinationLocation: formValues.destinationLocation,
        departureDate: formValues.departureDate
          ? format(formValues.departureDate, "yyyy-MM-dd")
          : "",
        ...(!!formValues.returnDate && {
          returnDate: format(formValues.returnDate, "yyyy-MM-dd"),
        }),
        passengers: {
          adults: formValues.passengers.adults.map((adult) => adult.fullName),
          children: formValues.passengers.children.map(
            (child) => child.fullName
          ),
          infants: formValues.passengers.infants.map(
            (infant) => infant.fullName
          ),
        },
        ...(!!formValues.notes?.length && { notes: formValues.notes }),
        hasAgreed: formValues.hasAgreed,
      };

      setIsFormSubmitting(true);
      await createTravelFlightBooking(payload);
      toast.success("Your flight has been booked successfully.");
      form.reset();
      setActiveTab("first");
      setIsFormSubmitted(true);
    } catch (error) {
      console.log(error);
      toast.error("Failed to complete flight booking.");
    } finally {
      setIsFormSubmitting(false);
    }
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

    if (searchOptions.departureLocation) {
      form.setValue("departureLocation", searchOptions.departureLocation);
    }

    if (searchOptions.destinationLocation) {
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchOptions]);

  if (isFormSubmitted) {
    return (
      <section className="text-center max-w-2xl mx-auto flex flex-col gap-4 items-center justify-center h-96">
        <PartyPopperIcon className="w-10 h-10" />

        <h2 className="text-4xl font-black">Congratulations</h2>

        <div className="flex flex-col gap-1">
          <p className="text-sm text-muted-foreground">
            Your flight booking has been successfully submitted. You&apos;ve
            made a key move toward ensuring a smooth travel experience. Thank
            you for choosing us for your travel planning.
          </p>
          <p className="text-sm text-muted-foreground">
            Please check your email for a confirmation receipt and other steps.
          </p>
        </div>

        <div className="flex gap-2">
          <Link href="/travel">
            <Button>Go to home</Button>
          </Link>
          <Button variant="outline" onClick={() => setIsFormSubmitted(false)}>
            Book again
          </Button>
        </div>
      </section>
    );
  }

  return (
    <Form {...form}>
      <form className="flex flex-col gap-6">
        <div>
          <h2 className="text-2xl font-bold">Book Flight</h2>
          <p className="text-sm text-muted-foreground">
            Please enter your travel information to proceed with flight booking.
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
