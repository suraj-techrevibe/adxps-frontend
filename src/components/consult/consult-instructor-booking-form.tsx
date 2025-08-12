"use client";

import {
  ChevronLeftIcon,
  ChevronRightIcon,
  Loader2Icon,
  PartyPopperIcon,
} from "lucide-react";
import React from "react";
import Link from "next/link";
import { toast } from "sonner";
import { format } from "date-fns";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  consultInstructorBookingFormSchema,
  ConsultInstructorBookingFormValues,
} from "@/schemas/consult-schema";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { createConsultInstructorBooking } from "@/services/consult-service";
import { ConsultInstructorBookingThirdForm } from "@/components/consult/consult-instructor-booking-third-form";
import { ConsultInstructorBookingFirstForm } from "@/components/consult/consult-instructor-booking-first-form";
import { ConsultInstructorBookingSecondForm } from "@/components/consult/consult-instructor-booking-second-form";

export function ConsultInstructorBookingForm() {
  const [isFormSubmitting, setIsFormSubmitting] =
    React.useState<boolean>(false);
  const [activeTab, setActiveTab] = React.useState<string>("first");
  const [isFormSubmitted, setIsFormSubmitted] = React.useState<boolean>(false);

  const form = useForm<ConsultInstructorBookingFormValues>({
    mode: "onSubmit",
    resolver: zodResolver(consultInstructorBookingFormSchema),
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
      desiredScore: "",
      goal: "",
      classMode: "",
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
      case "first":
        const isFirstFormValid = await form.trigger(["appointmentType"]);
        if (isFirstFormValid) {
          setActiveTab("second");
        }
        break;

      case "second":
        const isSecondFormValid = await form.trigger(["scheduledAt"]);
        if (isSecondFormValid) {
          setActiveTab("third");
        }
        break;

      case "third":
        const isThirdFromValid = await form.trigger([
          "firstName",
          "lastName",
          "email",
          "phone",
          "address",
          "service",
          "desiredScore",
          "goal",
          "classMode",
          "notes",
          "hasAgreed",
        ]);
        if (isThirdFromValid) {
          handleFormSubmit();
        }
        break;

      default:
        break;
    }
  }

  async function handleFormSubmit() {
    try {
      const formValues = form.getValues();
      const payload = {
        ...formValues,
        scheduledAt:
          format(formValues.scheduledAt.date ?? new Date(), "dd MMM yyyy") +
          " " +
          formValues.scheduledAt.time,
      };

      setIsFormSubmitting(true);
      await createConsultInstructorBooking(payload);
      toast.success("Book instructor successfully");
      form.reset();
      setIsFormSubmitted(true);
    } catch {
      toast.error("Failed to book instructor");
    } finally {
      setIsFormSubmitting(false);
    }
  }

  if (isFormSubmitted) {
    return (
      <section className="text-center max-w-2xl mx-auto flex flex-col gap-4 items-center justify-center h-96">
        <PartyPopperIcon className="w-10 h-10" />

        <h2 className="text-4xl font-black">Congratulations</h2>

        <div className="flex flex-col gap-1">
          <p className="text-sm text-muted-foreground">
            Your instructor has been successfully booked. You&apos;ve taken an
            important step toward getting the expert guidance you need.
          </p>
          <p className="text-sm text-muted-foreground">
            Please check your email for a confirmation receipt and other steps.
          </p>
        </div>

        <Link prefetch={false} href="/taxation">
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
            <ConsultInstructorBookingFirstForm />
          </TabsContent>

          <TabsContent value="second">
            <ConsultInstructorBookingSecondForm />
          </TabsContent>

          <TabsContent value="third">
            <ConsultInstructorBookingThirdForm />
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
