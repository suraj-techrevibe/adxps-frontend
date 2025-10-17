import React from "react";
import { Metadata } from "next";

import { FormLayout } from "@/components/layout/form-layout";
import { RemitCurrencyCreateForm } from "@/components/remit/remit-currency-create-form";

export const metadata: Metadata = {
  title: "Create Currency - Admin Panel",
};

export default function RemitCurrencyCreatePage() {
  return (
    <FormLayout
      title="Create Currency"
      subtitle="Fill details to create a new currency"
      fallbackRoute="/currencies"
    >
      <RemitCurrencyCreateForm />
    </FormLayout>
  );
}
