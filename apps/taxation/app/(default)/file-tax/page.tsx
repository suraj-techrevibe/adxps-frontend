import React, { Suspense } from "react";
import { Metadata } from "next";

import { TaxFilingForm } from "@/components/tax-filing/tax-filing-form";

export const metadata: Metadata = {
  title: "File Tax - AD Tax",
  description:
    "File your taxes online with AD Tax for fast, accurate, and hassle-free service. Maximize your refund with expert guidance.",
};

export default function TaxFilingFormPage() {
  return (
    <main className="w-full mx-auto pb-6 space-y-6">
      <Suspense fallback={null}>
        <TaxFilingForm />
      </Suspense>
    </main>
  );
}
