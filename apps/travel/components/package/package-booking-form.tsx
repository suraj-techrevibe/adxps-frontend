"use client";

import {
  ChevronLeftIcon,
  ChevronRightIcon,
  PartyPopperIcon,
} from "lucide-react";
import React from "react";
import Link from "next/link";
import { format } from "date-fns";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Form } from "@workspace/ui/components/form";
import { Icons } from "@workspace/ui/components/icons";
import { toast } from "@workspace/ui/components/sonner";
import { Button } from "@workspace/ui/components/button";
import { Tabs, TabsContent } from "@workspace/ui/components/tabs";
import { PackageBookingFirstForm } from "@/components/package/package-booking-first-form";
import { PackageBookingThirdForm } from "@/components/package/package-booking-third-form";
import { PackageBookingSecondForm } from "@/components/package/package-booking-second-form";
import { PassengerDialogForm } from "@/components/shared/passenger-dialog-form";

import {
  packageBookingFormSchema,
  PackageBookingFormValues,
} from "@/schemas/package-booking-form";
import { useAppSelector } from "@/hooks/use-app-selector";
import { extractName } from "@workspace/utils/extract-name";
import { PassengerFormValues } from "@/schemas/passenger-form";
import { useCreatePackageBookingMutation } from "@/store/api/travel-api";
import { TravelPackageBookingCreatePayload } from "@workspace/types/travel";

type PackageBookingFormProps = {
  searchOptions: {
    packageName?: string;
    duration?: string;
    address?: string;
    departureDate?: string;
    destinationLocation?: string;
    custom?: string;
  };
};

export function PackageBookingForm({ searchOptions }: PackageBookingFormProps) {
  const [activeTab, setActiveTab] = React.useState<string>("first");
  const [isFormSubmitted, setIsFormSubmitted] = React.useState<boolean>(false);
  const [isPassengerDialogOpen, setIsPassengerDialogOpen] =
    React.useState<boolean>(false);

  const profile = useAppSelector((state) => state.profile.info);

  const [createPackageBooking, { isLoading: isFormSubmitting }] =
    useCreatePackageBookingMutation();

  const form = useForm<PackageBookingFormValues>({
    mode: "onSubmit",
    resolver: zodResolver(packageBookingFormSchema),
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
        destinationLocation: formValues.destinationLocation.join(" | "),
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

      await createPackageBooking(payload).unwrap();
      toast.success("Your package has been booked successfully.");
      form.reset();
      setActiveTab("first");
      setIsFormSubmitted(true);
    } catch {
      toast.error("Failed to complete package booking.");
    }
  }

  function handleBackButton() {
    if (activeTab === "second") setActiveTab("first");
    else if (activeTab === "third") setActiveTab("second");
  }

  async function handleNextButton() {
    if (activeTab === "first") {
      const valid = await form.trigger([
        "firstName",
        "lastName",
        "phone",
        "email",
        "address",
      ]);
      if (valid) setActiveTab("second");
    } else if (activeTab === "second") {
      const valid = await form.trigger([
        "packageName",
        "duration",
        "destinationLocation",
        "departureDate",
        "passengers",
      ]);
      if (valid) setActiveTab("third");
    } else if (activeTab === "third") {
      const valid = await form.trigger([
        "includeAirportPickup",
        "includeHotelBooking",
        "notes",
        "hasAgreed",
      ]);
      if (valid) handleBookFlight();
    }
  }

  function handleChangePassengerDialog(value: boolean) {
    setIsPassengerDialogOpen(value);
  }

  function handleSavePassengersInfo(value: PassengerFormValues) {
    form.setValue("passengers", value);
  }

  React.useEffect(() => {
    if (searchOptions.custom === "true") {
      form.setValue("packageName", "Let Me Customize My Trip");
    }

    if (searchOptions.packageName) {
      form.setValue("packageName", searchOptions.packageName);
    }

    if (searchOptions.duration && !isNaN(Number(searchOptions.duration))) {
      form.setValue("duration", searchOptions.duration);
    }

    if (searchOptions.address) {
      form.setValue("address", searchOptions.address);
    }

    if (
      searchOptions.departureDate &&
      !isNaN(new Date(searchOptions.departureDate).getTime())
    ) {
      form.setValue("departureDate", new Date(searchOptions.departureDate));
    }

    if (
      searchOptions.destinationLocation &&
      searchOptions.destinationLocation.length > 0
    ) {
      form.setValue("destinationLocation", [searchOptions.destinationLocation]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchOptions, form]);

  React.useEffect(() => {
    if (profile) {
      const { firstName, lastName } = extractName(profile.name);

      form.setValue("firstName", firstName);
      form.setValue("lastName", lastName);
      form.setValue("email", profile.email);
      form.setValue("phone", profile.phone);
    }
  }, [profile, form]);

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
          <Link prefetch={false} href="/">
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
              className="min-w-24"
            >
              <ChevronLeftIcon className="w-4 h-4" />
              Back
            </Button>
            <Button
              type="button"
              disabled={isFormSubmitting}
              onClick={handleNextButton}
              className="min-w-24"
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

      <PassengerDialogForm
        isDialogOpen={isPassengerDialogOpen}
        handleChangeDialog={handleChangePassengerDialog}
        handleSavePassengersInfo={handleSavePassengersInfo}
        defaultValues={form.getValues().passengers}
      />
    </>
  );
}
