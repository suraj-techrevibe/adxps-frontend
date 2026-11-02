import React from "react";
import { Metadata } from "next";

import { FormLayout } from "@/components/layout/form-layout";
import { CareerCreateForm } from "@/components/career/career-create-form";

export const metadata: Metadata = {
  title: "Create Career Opening - Admin Panel",
};

export default function CareerCreatePage() {
  return (
    <FormLayout
      title="Create Career Opening"
      subtitle="Fill details to create a new career opening"
      fallbackRoute="/careers"
    >
      <CareerCreateForm />
    </FormLayout>
  );
}
