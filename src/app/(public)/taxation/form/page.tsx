import React from "react";
import { Metadata } from "next";

import { TaxReturnForm } from "@/components/tax-return/tax-return-form";

export const metadata: Metadata = {
  title: "Form | AD Tax",
};

export default function TaxationFormPage() {
  return (
    <main className="w-full max-w-[80rem] mx-auto px-6 py-6 space-y-6">
      <TaxReturnForm />
    </main>
  );
}
