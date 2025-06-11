import React from "react";
import Image from "next/image";

import { FlightBookingForm } from "@/components/travel/flight-booking-form";

export default function BookFlightFormPage() {
  return (
    <main className="w-full max-w-[80rem] mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
      <Image
        src="/images/travel/book-flight/cover.jpg"
        alt="cover"
        width={500}
        height={500}
        className="w-full h-auto rounded-3xl hidden lg:inline border border-border shadow aspect-[8/9] object-cover"
      />
      <FlightBookingForm />
    </main>
  );
}
