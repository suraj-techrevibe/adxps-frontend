import React from "react";
import { Metadata } from "next";

import { TaxReturnForm } from "@/components/tax-return/tax-return-form";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export const metadata: Metadata = {
  title: "Form | AD Tax",
};

export default function TaxationFormPage() {
  return (
    <main className="w-full max-w-[80rem] mx-auto px-6 py-6 space-y-6">
      <section>
        <Alert className="shadow-sm">
          <AlertTitle>Welcome!</AlertTitle>
          <AlertDescription>
            Let's get started with a few questions to help our tax experts
            understand your situation!
          </AlertDescription>
        </Alert>
      </section>

      <TaxReturnForm />
    </main>
  );
}
