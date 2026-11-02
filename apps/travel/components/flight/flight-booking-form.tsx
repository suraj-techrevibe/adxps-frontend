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
import { FlightBookingFirstForm } from "@/components/flight/flight-booking-first-form";
import { FlightBookingThirdForm } from "@/components/flight/flight-booking-third-form";
import { FlightBookingSecondForm } from "@/components/flight/flight-booking-second-form";
import { PassengerDialogForm } from "@/components/shared/passenger-dialog-form";

import {
  TicketCategoryEnum,
  TravelFlightBookingCreatePayload,
  TravelTypeEnum,
} from "@workspace/types/travel";
import {
  flightBookingFormSchema,
  FlightBookingFormValues,
} from "@/schemas/flight-booking-form";
import { useAppSelector } from "@/hooks/use-app-selector";
import { extractName } from "@workspace/utils/extract-name";
import { PassengerFormValues } from "@/schemas/passenger-form";
import { FlightSegmentFormValues } from "@/schemas/flight-segment-form";
import { useCreateFlightBookingMutation } from "@/store/api/travel-api";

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
    dealId?: string;
  };
};

export function FlightBookingForm({
  searchOptions,
}: TravelFlightBookingFormProps) {
  const [activeTab, setActiveTab] = React.useState<string>("first");
  const [isFormSubmitted, setIsFormSubmitted] = React.useState<boolean>(false);

  const [selectedSegment, setSelectedSegment] = React.useState<number>(0);
  const [isPassengerDialogOpen, setIsPassengerDialogOpen] =
    React.useState<boolean>(false);

  const profile = useAppSelector((state) => state.profile.info);

  const [createFlightBooking, { isLoading: isFormSubmitting }] =
    useCreateFlightBookingMutation();

  const form = useForm<FlightBookingFormValues>({
    mode: "onSubmit",
    resolver: zodResolver(flightBookingFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      travelType: "",
      segments: [
        {
          ticketCategory: "",
          departureLocation: "",
          destinationLocation: "",
          departureDate: null,
          passengers: {
            adults: [],
            children: [],
            infants: [],
          },
        },
      ],
      returnDate: null,
      notes: "",
      hasAgreed: false,
    },
  });

  async function handleBookFlight() {
    try {
      const formValues = form.getValues();
      const segments = formValues.segments.map((segment) => {
        return {
          ...segment,
          departureDate: segment.departureDate
            ? format(segment.departureDate, "yyyy-MM-dd")
            : "",
          passengers: {
            adults: segment.passengers.adults.map((adult) => adult.fullName),
            children: segment.passengers.children.map(
              (child) => child.fullName
            ),
            infants: segment.passengers.infants.map(
              (infant) => infant.fullName
            ),
          },
        };
      });

      const payload: TravelFlightBookingCreatePayload = {
        firstName: formValues.firstName,
        lastName: formValues.lastName,
        phone: formValues.phone,
        email: formValues.email,
        travelType: formValues.travelType,
        segments,
        ...(formValues.travelType === TravelTypeEnum.RETURN &&
          !!formValues.returnDate && {
            returnDate: format(formValues.returnDate, "yyyy-MM-dd"),
          }),
        ...(!!searchOptions.dealId && {
          dealId: searchOptions.dealId,
        }),
        ...(!!formValues.notes?.length && { notes: formValues.notes }),
        hasAgreed: formValues.hasAgreed,
      };
      await createFlightBooking(payload).unwrap();
      toast.success("Your flight has been booked successfully.");
      form.reset();
      setActiveTab("first");
      setIsFormSubmitted(true);
    } catch {
      toast.error("Failed to complete flight booking.");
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
      case "first": {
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
      }

      case "second": {
        const isSecondFormValid = await form.trigger([
          "travelType",
          "segments",
          "returnDate",
        ]);

        if (isSecondFormValid) {
          setActiveTab("third");
        }

        break;
      }

      case "third": {
        const isThirdFromValid = await form.trigger(["notes", "hasAgreed"]);

        if (isThirdFromValid) {
          handleBookFlight();
        }

        break;
      }

      default:
        break;
    }
  }

  function handleChangePassengerDialog(value: boolean) {
    setIsPassengerDialogOpen(value);
    setSelectedSegment(0);
  }

  function handleOpenPassengerDialog(segmentIndex: number) {
    handleChangePassengerDialog(true);
    setSelectedSegment(segmentIndex);
  }

  function handleSavePassengersInfo(value: PassengerFormValues) {
    const segments = form.getValues().segments;
    const updatedSegments = segments.map((segment, i) => {
      if (i === selectedSegment) {
        return {
          ...segment,
          passengers: value,
        };
      }
      return segment;
    });

    form.setValue("segments", updatedSegments);
    setSelectedSegment(0);
  }

  React.useEffect(() => {
    if (
      searchOptions.travelType &&
      Object.values(TravelTypeEnum).includes(
        searchOptions.travelType as TravelTypeEnum
      )
    ) {
      form.setValue("travelType", searchOptions.travelType);
    }

    if (searchOptions.travelType === TravelTypeEnum.MULTI_CITY) {
      const flightSegment: FlightSegmentFormValues = {
        ticketCategory: "",
        departureLocation: "",
        destinationLocation: "",
        departureDate: null,
        passengers: {
          adults: [],
          children: [],
          infants: [],
        },
      };

      form.setValue("segments", [flightSegment, flightSegment]);
    } else {
      const flightSegment: FlightSegmentFormValues = {
        ticketCategory: "",
        departureLocation: "",
        destinationLocation: "",
        departureDate: null,
        passengers: {
          adults: [],
          children: [],
          infants: [],
        },
      };

      if (
        searchOptions.ticketCategory &&
        Object.values(TicketCategoryEnum).includes(
          searchOptions.ticketCategory as TicketCategoryEnum
        )
      ) {
        flightSegment.ticketCategory = searchOptions.ticketCategory;
      }

      if (searchOptions.adults && !isNaN(Number(searchOptions.adults))) {
        flightSegment.passengers.adults = Array(
          Number(searchOptions.adults) - 1
        ).fill({
          fullName: "",
        });
      }

      if (searchOptions.children && !isNaN(Number(searchOptions.children))) {
        flightSegment.passengers.children = Array(
          Number(searchOptions.children)
        ).fill({
          fullName: "",
        });
      }

      if (searchOptions.infants && !isNaN(Number(searchOptions.infants))) {
        flightSegment.passengers.infants = Array(
          Number(searchOptions.infants)
        ).fill({
          fullName: "",
        });
      }

      if (searchOptions.departureLocation) {
        flightSegment.departureLocation = searchOptions.departureLocation;
      }

      if (searchOptions.destinationLocation) {
        flightSegment.destinationLocation = searchOptions.destinationLocation;
      }

      if (
        searchOptions.departureDate &&
        !isNaN(new Date(searchOptions.departureDate).getTime())
      ) {
        flightSegment.departureDate = new Date(searchOptions.departureDate);
      }

      form.setValue("segments", [flightSegment]);

      if (
        searchOptions.returnDate &&
        searchOptions.travelType === TravelTypeEnum.RETURN &&
        !isNaN(new Date(searchOptions.returnDate).getTime())
      ) {
        form.setValue("returnDate", new Date(searchOptions.returnDate));
      }
    }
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
            Your flight enquiry has been submitted successfully!
             ✈️ Our team will contact you via WhatsApp with available flight options and pricing.
          </p>
          <p className="text-sm text-muted-foreground">
            Please check your email for a confirmation receipt and other steps.
          </p>
          <p className="text-sm text-muted-foreground">
              Thank you for choosing AD Travels!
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
            <h2 className="text-2xl font-bold">Book Flight</h2>
            <p className="text-sm text-muted-foreground">
              Please enter your travel information to proceed with flight
              booking.
            </p>
          </div>

          <Tabs value={activeTab} className="w-full">
            <TabsContent value="first">
              <FlightBookingFirstForm />
            </TabsContent>

            <TabsContent value="second">
              <FlightBookingSecondForm
                handleOpenPassengerDialog={handleOpenPassengerDialog}
              />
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
                  {activeTab === "third" ? "Send Enquiry" : "Continue"}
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
        defaultValues={form.getValues().segments[selectedSegment]?.passengers}
      />
    </>
  );
}
