import React from "react";
import Image from "next/image";
import { Metadata } from "next";

import { FlightBookingForm } from "@/components/travel/flight-booking-form";

export const metadata: Metadata = {
  title: "Book Flight - AD Travel",
  description:
    "Book your next flight with AD Travel for the best prices, easy booking, and great travel options worldwide.",
};

type BookFlightFormPageProps = {
  searchParams: Promise<{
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
  }>;
};

export default async function BookFlightFormPage({
  searchParams,
}: BookFlightFormPageProps) {
  const searchOptions = await searchParams;

  return (
    <main className="w-full max-w-[80rem] mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
      <Image
        src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNXx8VbMYOKH5ua1GTtxd9Bi7EVRjkhmy2UNwZ"
        alt="cover"
        unoptimized={true}
        width={500}
        height={500}
        className="w-full h-auto rounded-3xl hidden lg:inline border border-border shadow aspect-[3/4] object-cover"
      />
      <FlightBookingForm searchOptions={searchOptions} />
    </main>
  );
}
