import React from "react";
import { Metadata } from "next";

import { ContactForm } from "@/components/morgage-broker/contact-form";

export const metadata: Metadata = {
  title: "Contact - AD Tax",
  description:
    "Get in touch with AD Tax for expert tax inquiries, personalized support, and professional tax assistance.",
};

type ContactPageProps = {
  searchParams: Promise<{
    purpose?: string;
  }>;
};

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const searchOptions = await searchParams;

  return (
    <main className="w-full max-w-[80rem] mx-auto px-6 py-12 flex flex-col gap-6 md:gap-12 items-center">
      <div className="text-center w-full max-w-2xl space-y-1">
        <h2 className="scroll-m-20 text-3xl font-bold tracking-tight">
          Contact
        </h2>
        <p className="text-muted-foreground">
          We&apos;re here to help you every step of the way. Whether you have
          questions, need assistance with our services, or want personalized
          guidance—feel free to get in touch with our team anytime.
        </p>
      </div>

      <ContactForm searchOptions={searchOptions} />
    </main>
  );
}
