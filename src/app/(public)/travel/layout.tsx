import React from "react";
import { Metadata } from "next";

import { TravelHeader } from "@/components/travel/travel-header";
import { TravelFooter } from "@/components/travel/travel-footer";

export const metadata: Metadata = {
  title: "AD Travel",
  description:
    "We are a travel agency dedicated to providing seamless booking services and personalized travel experiences tailored to your needs and destinations.",
};

export default function TaxationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <TravelHeader />
      {children}
      <TravelFooter />
    </>
  );
}
