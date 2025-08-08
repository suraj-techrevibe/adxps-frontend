import React from "react";
import { Metadata } from "next";

import { ConsultAppointmentBookingForm } from "@/components/consult/consult-appointment-booking-form";

export const metadata: Metadata = {
  title: "Book Appointment - AD Consult",
  description:
    "Book your appointment with AD Consult for expert advice and personalized consulting services tailored to your needs.",
};

export default function ConsultBookAppointmentPage() {
  return (
    <main className="w-full max-w-[80rem] mx-auto px-6 py-12 flex flex-col gap-6 md:gap-12 items-center">
      <div className="text-center w-full max-w-2xl space-y-1">
        <h2 className="scroll-m-20 text-3xl font-bold tracking-tight">
          Book Appointment
        </h2>

        <p className="text-muted-foreground">
          Have questions? We&apos;re here to help. Reserve your spot for a
          one-on-one session with our experienced consultants.
        </p>
      </div>

      <ConsultAppointmentBookingForm />
    </main>
  );
}
