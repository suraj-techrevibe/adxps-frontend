import React from "react";
import { Metadata } from "next";

import { FileTaxForm } from "@/components/taxation/file-tax-form";

export const metadata: Metadata = {
  title: "Form | AD Tax",
};

export default function TaxationFileTaxPage() {
  return (
    <main className="w-full max-w-[80rem] mx-auto px-6 py-6 space-y-6">
      <FileTaxForm />
    </main>
  );
}
