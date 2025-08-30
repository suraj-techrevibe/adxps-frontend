import React from "react";
import { Metadata } from "next";

import { AdminFormLayout } from "@/components/shared/admin-form-layout";
import { TravelFlightDealCreateForm } from "@/components/travel/travel-flight-deal-create-form";

export const metadata: Metadata = {
  title: "Create Flight Deal - Admin Panel",
};

export default function TravelFlightDealCreatePage() {
  return (
    <AdminFormLayout
      title="Create Flight Deal"
      subtitle="Fill details to create a new flight deal"
      fallbackRoute="/admin/flight-deals"
    >
      <TravelFlightDealCreateForm />
    </AdminFormLayout>
  );
}
