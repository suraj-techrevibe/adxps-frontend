import React from "react";
import { Metadata } from "next";

import { TravelContactForm } from "@/components/travel/travel-contact-form";

export const metadata: Metadata = {
  title: "Contact - AD Travel",
  description:
    "Get in touch with AD Travel for inquiries, support, and travel assistance. We’re here to help you plan your perfect trip.",
};

type TravelContactPageProps = {
  searchParams: Promise<{
    purpose?: string;
  }>;
};

export default async function TravelContactPage({
  searchParams,
}: TravelContactPageProps) {
  const searchOptions = await searchParams;

  return (
    <main className="w-full max-w-[80rem] mx-auto px-6 py-12 flex flex-col gap-6 md:gap-12 items-center">
      <div className="text-center w-full max-w-2xl space-y-1">
        <h2 className="scroll-m-20 text-3xl font-bold tracking-tight">
          Contact
        </h2>
        <p className="text-muted-foreground">
          Have questions or ready to plan your next adventure? Fill out the form
          below and our travel experts will get back to you shortly.
        </p>
      </div>

      <TravelContactForm searchOptions={searchOptions} />
    </main>
  );
}
