import React from "react";

import { TaxReturnHeader } from "@/components/tax-return/tax-return-header";

export default function TaxReturnLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <TaxReturnHeader />
      {children}
    </>
  );
}
