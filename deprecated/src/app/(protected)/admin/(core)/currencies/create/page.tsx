import React from "react";
import { Metadata } from "next";

import { AdminFormLayout } from "@/components/shared/admin-form-layout";
import { RemitCurrencyCreateForm } from "@/components/remit/remit-currency-create-form";

export const metadata: Metadata = {
  title: "Create Currency - Admin Panel",
};

export default function RemitCurrencyCreatePage() {
  return (
    <AdminFormLayout
      title="Create Currency"
      subtitle="Fill details to create a new currency"
      fallbackRoute="/admin/currencies"
    >
      <RemitCurrencyCreateForm />
    </AdminFormLayout>
  );
}
