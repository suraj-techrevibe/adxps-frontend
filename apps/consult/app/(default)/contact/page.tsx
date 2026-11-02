import React from "react";
import { Metadata } from "next";

import { InquiryForm } from "@/components/forms/inquiry-form";

export const metadata: Metadata = {
  title: "Contact - AD Consult",
  description:
    "Get in touch with AD Consult for inquiries, guidance, and professional support. We’re here to help you navigate your challenges and move your projects forward.",
};

export default async function ContactPage() {
  return (
    <main className="w-full max-w-[80rem] mx-auto px-6 py-12 flex flex-col gap-6 md:gap-12 items-center">
      <div className="text-center w-full max-w-2xl space-y-1">
        <h2 className="scroll-m-20 text-3xl font-bold tracking-tight">
          Contact
        </h2>
        <p className="text-muted-foreground">
          Have questions or ready to take the next step? Fill out the form below
          and our consultants will get back to you shortly with the support you
          need.
        </p>
      </div>

      <InquiryForm />
    </main>
  );
}
