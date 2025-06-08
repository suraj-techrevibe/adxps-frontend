import React from "react";
import { Metadata } from "next";

import { TaxationHeader } from "@/components/taxation/taxation-header";
import { TaxationFooter } from "@/components/taxation/taxation-footer";

export const metadata: Metadata = {
  title: "AD Tax",
  description:
    "We are a trusted tax-return agency dedicated to providing accurate, reliable, and personalized tax services for individuals and businesses.",
};

export default function TaxationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <TaxationHeader />
      {children}
      <TaxationFooter />
    </>
  );
}
