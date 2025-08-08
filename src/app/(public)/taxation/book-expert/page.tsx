import React from "react";
import { Metadata } from "next";

import { TaxExpertBookingForm } from "@/components/taxation/tax-expert-booking-form";

export const metadata: Metadata = {
  title: "Book Expert - AD Tax",
  description:
    "Book a tax expert at AD Tax for fast, accurate, and stress-free tax filing. Get expert guidance tailored to your financial needs.",
};

export default function TaxExpertBookingFormPage() {
  return (
    <main className="w-full max-w-[80rem] mx-auto px-6 py-6 space-y-4">
      <TaxExpertBookingForm />
    </main>
  );
}
