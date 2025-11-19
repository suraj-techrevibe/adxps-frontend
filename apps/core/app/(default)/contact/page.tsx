import React from "react";
import { Metadata } from "next";

import { ContactFormSection } from "@/components/contact/contact-form-section";
import { ContactDetailSection } from "@/components/contact/contact-detail-section";

export const metadata: Metadata = {
  title: "Contact - AD Express Services",
  description:
    "Get in touch with AD Express Services for assistance with travel bookings, taxation support, remittance services, and more. Our team is here to help you with reliable and hassle-free solutions.",
};

export default function ContactPage() {
  return (
    <main>
      <ContactDetailSection />
      <ContactFormSection />
    </main>
  );
}
