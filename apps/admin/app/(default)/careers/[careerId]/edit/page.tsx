import React from "react";
import { Metadata } from "next";

import { FormLayout } from "@/components/layout/form-layout";
import { CareerEditForm } from "@/components/career/career-edit-form";

export const metadata: Metadata = {
  title: "Edit Career Opening - Admin Panel",
};

export default function CareerEditPage() {
  return (
    <FormLayout
      title="Edit Career Opening"
      subtitle="Modify existing details to update career opening"
      fallbackRoute="/careers"
    >
      <CareerEditForm />
    </FormLayout>
  );
}
