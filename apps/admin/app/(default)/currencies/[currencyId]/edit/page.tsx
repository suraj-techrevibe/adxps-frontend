import React from "react";
import { Metadata } from "next";

import { FormLayout } from "@/components/layout/form-layout";
import { RemitCurrencyEditForm } from "@/components/remit/remit-currency-edit-form";

export const metadata: Metadata = {
  title: "Edit Currency - Admin Panel",
};

export default function RemitCurrencyUpdatePage() {
  return (
    <FormLayout
      title="Edit Currency"
      subtitle="Modify existing details to update currency"
      fallbackRoute="/currencies"
    >
      <RemitCurrencyEditForm />
    </FormLayout>
  );
}
