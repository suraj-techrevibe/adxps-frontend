import React from "react";
import { Metadata } from "next";

import { ExpertBookingForm } from "@/components/expert-booking/expert-booking-form";

export const metadata: Metadata = {
  title: "Book Expert - AD Tax",
  description:
    "Book a tax expert at AD Tax for fast, accurate, and stress-free tax filing. Get expert guidance tailored to your financial needs.",
};

export default function TaxExpertBookingFormPage() {
  return (
    <main
      className="w-full mx-auto pb-6 space-y-4"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.6), rgba(255,255,255,0.6)), url('/images/contactBg.png')",
        backgroundSize: "auto",
        backgroundPosition: "start",
      }}
    >
      <ExpertBookingForm />
    </main>
  );
}
