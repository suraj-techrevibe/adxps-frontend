import React from "react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function TaxationBookExpertPage() {
  return (
    <main className="w-full max-w-[80rem] mx-auto px-6 py-6 space-y-6">
      <section>
        <Alert className="shadow-sm">
          <AlertTitle>Welcome!</AlertTitle>
          <AlertDescription>
            Let&apos;s get started with a few questions to help our tax experts
            understand your situation!
          </AlertDescription>
        </Alert>
      </section>
    </main>
  );
}
