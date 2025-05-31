import React from "react";
import { Metadata } from "next";

import { TaxReturnHeader } from "@/components/tax-return/tax-return-header";
import { TaxReturnFooter } from "@/components/tax-return/tax-return-footer";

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
      <TaxReturnHeader />
      {children}
      <TaxReturnFooter />
    </>
  );
}
