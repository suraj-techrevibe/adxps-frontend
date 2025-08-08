import React from "react";
import { Metadata } from "next";

import { ConsultInstructorBookingForm } from "@/components/consult/consult-instructor-booking-form";

export const metadata: Metadata = {
  title: "Book Instructor - AD Consult",
  description:
    "Book an expert instructor at AD Consult for personalized training and professional development tailored to your goals.",
};

export default function ConsultBookInstructorPage() {
  return (
    <main className="w-full max-w-[80rem] mx-auto px-6 py-12 flex flex-col gap-6 md:gap-12 items-center">
      <div className="text-center w-full max-w-2xl space-y-1">
        <h2 className="scroll-m-20 text-3xl font-bold tracking-tight">
          Book Instructor
        </h2>

        <p className="text-muted-foreground">
          Ready to learn? We&apos;re here to guide you. Reserve your spot in an
          engaging class with our expert instructors.
        </p>
      </div>

      <ConsultInstructorBookingForm />
    </main>
  );
}
