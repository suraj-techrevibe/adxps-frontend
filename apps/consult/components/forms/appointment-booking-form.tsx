"use client";

import {
  ChevronLeftIcon,
  ChevronRightIcon,
  Loader2Icon,
  PartyPopperIcon,
} from "lucide-react";
import React from "react";
import Link from "next/link";
import { format } from "date-fns";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Form } from "@workspace/ui/components/form";
import { toast } from "@workspace/ui/components/sonner";
import { Button } from "@workspace/ui/components/button";
import { Tabs, TabsContent } from "@workspace/ui/components/tabs";
import { AppointmentBookingFirstForm } from "@/components/forms/appointment-booking-first-form";
import { AppointmentBookingSecondForm } from "@/components/forms/appointment-booking-second-form";
import { AppointmentBookingThirdForm } from "@/components/forms/appointment-booking-thrid-form";

import {
  appointmentBookingFormSchema,
  AppointmentBookingFormValues,
} from "@/schemas/appointment-booking-form";
import { useAppSelector } from "@/hooks/use-app-selector";
import { extractName } from "@workspace/utils/extract-name";
import { appointmentTypes } from "@/constants/appointment-types";
import { useCreateAppointmentBookingMutation } from "@/store/api/consult-api";

export function AppointmentBookingForm() {
  const [activeTab, setActiveTab] = React.useState<string>("first");
  const [isFormSubmitted, setIsFormSubmitted] = React.useState<boolean>(false);

  const profile = useAppSelector((state) => state.profile.info);

  const [createAppointmentBooking, { isLoading: isFormSubmitting }] =
    useCreateAppointmentBookingMutation();

  const form = useForm<AppointmentBookingFormValues>({
    mode: "onSubmit",
    resolver: zodResolver(appointmentBookingFormSchema),
    defaultValues: {
      appointmentType: "",
      scheduledAt: {
        date: null,
        time: "",
      },
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      address: "",
      service: "",
      notes: "",
      hasAgreed: false,
    },
  });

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
        const isFirstFormValid = await form.trigger(["appointmentType"]);
        if (isFirstFormValid) {
          setActiveTab("second");
        }
        break;
      }

      case "second": {
        const isSecondFormValid = await form.trigger(["scheduledAt"]);
        if (isSecondFormValid) {
          setActiveTab("third");
        }
        break;
      }

      case "third": {
        const isThirdFromValid = await form.trigger([
          "firstName",
          "lastName",
          "phone",
          "email",
          "address",
          "service",
          "notes",
          "hasAgreed",
        ]);
        if (isThirdFromValid) {
          handleFormSubmit();
        }
        break;
      }

      default:
        break;
    }
  }

  async function handleFormSubmit() {
    try {
      const formValues = form.getValues();
      const payload = {
        ...formValues,
        appointmentType:
          appointmentTypes.find((i) => i.id === formValues.appointmentType)
            ?.title ?? "",
        scheduledAt:
          format(formValues.scheduledAt.date ?? new Date(), "dd MMM yyyy") +
          " " +
          formValues.scheduledAt.time,
      };

      await createAppointmentBooking(payload).unwrap();
      toast.success("Book appointment successfully");
      form.reset();
      setIsFormSubmitted(true);
    } catch {
      toast.error("Failed to book appointment");
    }
  }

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
            Your appointment has been successfully booked. You&apos;ve taken an
            important step toward getting the expert guidance you need.
          </p>
          <p className="text-sm text-muted-foreground">
            Please check your email for a confirmation receipt and other steps.
          </p>
        </div>

        <Link prefetch={false} href="/">
          <Button>Go to home</Button>
        </Link>
      </section>
    );
  }

  return (
    <Form {...form}>
      <form className="flex flex-col gap-6 max-w-2xl w-full">
        <Tabs value={activeTab} className="w-full">
          <TabsContent value="first">
            <AppointmentBookingFirstForm />
          </TabsContent>

          <TabsContent value="second">
            <AppointmentBookingSecondForm />
          </TabsContent>

          <TabsContent value="third">
            <AppointmentBookingThirdForm />
          </TabsContent>
        </Tabs>

        <div className="flex justify-between">
          <Button
            type="button"
            variant="outline"
            disabled={activeTab === "first" || isFormSubmitting}
            onClick={handleBackButton}
            className="min-w-24 cursor-pointer"
          >
            <ChevronLeftIcon className="w-4 h-4" />
            Back
          </Button>

          <Button
            type="button"
            disabled={isFormSubmitting}
            onClick={handleNextButton}
            className="min-w-24 cursor-pointer"
          >
            {isFormSubmitting ? (
              <Loader2Icon className="w-4 h-4 animate-spin" />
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
