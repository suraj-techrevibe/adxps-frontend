import React from "react";
import { Metadata } from "next";

import { AdminFormLayout } from "@/components/shared/admin-form-layout";
import { TravelFlightDealForm } from "@/components/travel/travel-flight-deal-form";

export const metadata: Metadata = {
  title: "Edit Flight Deal - Admin Panel",
};

export default function FlightDealEditPage() {
  return (
    <AdminFormLayout
      title="Edit Flight Deal"
      subtitle="Modify existing details to update flight deals"
      fallbackRoute="/admin/flight-deals"
    >
      <TravelFlightDealForm isEditing={true} />
    </AdminFormLayout>
  );
}
