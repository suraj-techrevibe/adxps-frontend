import React from "react";

import { TravelContactForm } from "@/components/travel/travel-contact-form";

export default function TravelContactPage() {
  return (
    <main className="w-full max-w-[80rem] mx-auto px-6 py-12 border-b border-border flex flex-col gap-6 md:gap-12 items-center">
      <div className="text-center w-full md:w-1/2 space-y-1">
        <h2 className="scroll-m-20 text-3xl font-bold tracking-tight">
          Contact
        </h2>
        <p className="text-muted-foreground">
          Have questions or ready to plan your next adventure? Fill out the form
          below and our travel experts will get back to you shortly.
        </p>
      </div>

      <TravelContactForm />
    </main>
  );
}
