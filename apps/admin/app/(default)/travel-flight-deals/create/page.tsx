import React from "react";
import { Metadata } from "next";

import { FormLayout } from "@/components/layout/form-layout";
import { TravelFlightDealCreateForm } from "@/components/travel/travel-flight-deal-create-form";

export const metadata: Metadata = {
  title: "Create Hot Deal - Admin Panel",
};

export default function TravelFlightDealCreatePage() {
  return (
    <FormLayout
      title="Create Hot Deal"
      subtitle="Fill details to create a new hot deal"
      fallbackRoute="/travel-flight-deals"
    >
      <TravelFlightDealCreateForm />
    </FormLayout>
  );
}
