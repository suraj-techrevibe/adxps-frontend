import React from "react";

import { TaxReturnHeader } from "@/components/tax-return/tax-return-header";
import { TaxReturnFooter } from "@/components/tax-return/tax-return-footer";

export default function TaxReturnLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <TaxReturnHeader />
      {children}
      <TaxReturnFooter />
    </>
  );
}
