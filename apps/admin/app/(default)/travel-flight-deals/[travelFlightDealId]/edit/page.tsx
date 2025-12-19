import React from "react";
import { Metadata } from "next";

import { FormLayout } from "@/components/layout/form-layout";
import { TravelFlightDealEditForm } from "@/components/travel/travel-flight-deal-edit-form";

export const metadata: Metadata = {
  title: "Edit Flight Deal - Admin Panel",
};

export default function TravelFlightDealEditPage() {
  return (
    <FormLayout
      title="Edit Flight Deal"
      subtitle="Modify existing details to update flight deal"
      fallbackRoute="/travel-flight-deals"
    >
      <TravelFlightDealEditForm />
    </FormLayout>
  );
}
