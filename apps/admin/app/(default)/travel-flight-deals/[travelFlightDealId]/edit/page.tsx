import React from "react";
import { Metadata } from "next";

import { FormLayout } from "@/components/layout/form-layout";
import { TravelFlightDealEditForm } from "@/components/travel/travel-flight-deal-edit-form";

export const metadata: Metadata = {
  title: "Edit Hot Deal - Admin Panel",
};

export default function TravelFlightDealEditPage() {
  return (
    <FormLayout
      title="Edit Hot Deal"
      subtitle="Modify existing details to update hot deal"
      fallbackRoute="/travel-flight-deals"
    >
      <TravelFlightDealEditForm />
    </FormLayout>
  );
}
