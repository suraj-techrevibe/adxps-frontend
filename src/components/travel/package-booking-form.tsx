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
  travelPackageBookingFormSchema,
  TravelPackageBookingFormValues,
  TravelPassengerFormValues,
} from "@/schemas/travel-schema";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/shared/icons";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { TravelPackageBookingCreatePayload } from "@/types/travel";
import { createTravelPackageBooking } from "@/services/travel-service";
import { PackageBookingFirstForm } from "@/components/travel/package-booking-first-form";
import { PackageBookingThirdForm } from "@/components/travel/package-booking-third-form";
import { PackageBookingSecondForm } from "@/components/travel/package-booking-second-form";
import { TravelPassengerDialogForm } from "@/components/travel/travel-passenger-dialog-form";

type PackageBookingFormProps = {
  searchOptions: {
    packageName?: string;
    duration?: string;
    destinationLocation?: string;
    custom?: string;
  };
};

export function PackageBookingForm({ searchOptions }: PackageBookingFormProps) {
  const [activeTab, setActiveTab] = useState<string>("first");
  const [isFormSubmitted, setIsFormSubmitted] = useState<boolean>(false);
  const [isFormSubmitting, setIsFormSubmitting] = useState<boolean>(false);
  const [isPassengerDialogOpen, setIsPassengerDialogOpen] =
    useState<boolean>(false);

  const form = useForm<TravelPackageBookingFormValues>({
    mode: "onSubmit",
    resolver: zodResolver(travelPackageBookingFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      address: "",
      packageName: "",
      duration: "",
      destinationLocation: [],
      departureDate: null,
      passengers: {
        adults: [],
        children: [],
        infants: [],
      },
      includeAirportPickup: "",
      includeHotelBooking: "",
      notes: "",
      hasAgreed: false,
    },
  });

  async function handleBookFlight() {
    try {
      const formValues = form.getValues();
      const payload: TravelPackageBookingCreatePayload = {
        firstName: formValues.firstName,
        lastName: formValues.lastName,
        phone: formValues.phone,
        email: formValues.email,
        address: formValues.address,
        packageName: formValues.packageName,
        duration: Number(formValues.duration),
        destinationLocation: formValues.destinationLocation
          .map((tag) => tag.text)
          .join(" | "),
        departureDate: formValues.departureDate
          ? format(formValues.departureDate, "yyyy-MM-dd")
          : "",
        passengers: {
          adults: formValues.passengers.adults.map((adult) => adult.fullName),
          children: formValues.passengers.children.map(
            (child) => child.fullName
          ),
          infants: formValues.passengers.infants.map(
            (infant) => infant.fullName
          ),
        },
        includeAirportPickup: formValues.includeAirportPickup === "yes",
        includeHotelBooking: formValues.includeHotelBooking === "yes",
        ...(!!formValues.notes?.length && { notes: formValues.notes }),
        hasAgreed: formValues.hasAgreed,
      };

      setIsFormSubmitting(true);
      await createTravelPackageBooking(payload);
      toast.success("Your package has been booked successfully.");
      form.reset();
      setActiveTab("first");
      setIsFormSubmitted(true);
    } catch {
      toast.error("Failed to complete package booking.");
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
          "address",
        ]);
        if (isFirstFormValid) {
          setActiveTab("second");
        }
        break;

      case "second":
        const isSecondFormValid = await form.trigger([
          "packageName",
          "duration",
          "destinationLocation",
          "departureDate",
          "passengers",
        ]);
        if (isSecondFormValid) {
          setActiveTab("third");
        }
        break;

      case "third":
        const isThirdFromValid = await form.trigger([
          "includeAirportPickup",
          "includeHotelBooking",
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

  function handleChangePassengerDialog(value: boolean) {
    setIsPassengerDialogOpen(value);
  }

  function handleSavePassengersInfo(value: TravelPassengerFormValues) {
    form.setValue("passengers", value);
  }

  useEffect(() => {
    if (searchOptions.custom === "true") {
      form.setValue("packageName", "Let Me Customize My Trip");
    }

    if (searchOptions.packageName) {
      form.setValue("packageName", searchOptions.packageName);
    }

    if (searchOptions.duration && !isNaN(Number(searchOptions.duration))) {
      form.setValue("duration", searchOptions.duration);
    }

    if (
      searchOptions.destinationLocation &&
      searchOptions.destinationLocation.length > 0
    ) {
      form.setValue("destinationLocation", [
        {
          id: "1",
          text: searchOptions.destinationLocation,
        },
      ]);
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
            Your package booking has been successfully submitted. Thank you for
            choosing us to plan your journey. One of our travel agents will
            review your details and get back to you shortly to customize your
            itinerary to suit your preferences.
          </p>
          <p className="text-sm text-muted-foreground">
            Please check your email for a confirmation receipt and other steps.
          </p>
        </div>

        <div className="flex gap-2">
          <Link prefetch={false} href="/travel">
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
    <>
      <Form {...form}>
        <form className="flex flex-col gap-6">
          <div>
            <h2 className="text-2xl font-bold">Book Package</h2>
            <p className="text-sm text-muted-foreground">
              Please provide your details to proceed with booking your trip.
            </p>
          </div>

          <Tabs value={activeTab} className="w-full">
            <TabsContent value="first">
              <PackageBookingFirstForm />
            </TabsContent>

            <TabsContent value="second">
              <PackageBookingSecondForm
                handleChangePassengerDialog={handleChangePassengerDialog}
              />
            </TabsContent>

            <TabsContent value="third">
              <PackageBookingThirdForm />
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

      <TravelPassengerDialogForm
        isDialogOpen={isPassengerDialogOpen}
        handleChangeDialog={handleChangePassengerDialog}
        handleSavePassengersInfo={handleSavePassengersInfo}
        defaultValues={form.getValues().passengers}
      />
    </>
  );
}
