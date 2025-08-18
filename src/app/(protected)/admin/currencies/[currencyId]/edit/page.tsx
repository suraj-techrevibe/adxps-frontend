import React from "react";
import { Metadata } from "next";

import { AdminFormLayout } from "@/components/shared/admin-form-layout";
import { RemitCurrencyForm } from "@/components/remit/remit-currency-form";

export const metadata: Metadata = {
  title: "Edit Currency - Admin Panel",
};

export default function RemitCurrencyUpdatePage() {
  return (
    <AdminFormLayout
      title="Edit Currency"
      subtitle="Modify existing details to update currency"
      fallbackRoute="/admin/currencies"
    >
      <RemitCurrencyForm isEditing={true} />
    </AdminFormLayout>
  );
}
