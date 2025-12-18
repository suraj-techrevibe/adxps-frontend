import React from "react";
import { Metadata } from "next";

import { ListLayout } from "@/components/layout/list-layout";
import { TaxFilingTable } from "@/components/taxation/tax-filing-table";

export const metadata: Metadata = {
  title: "File Tax - Admin Panel",
};

export default function TaxFilingListPage() {
  return (
    <ListLayout
      title="File Tax"
      subtitle="Here's a list of all the tax filings."
    >
      <TaxFilingTable />
    </ListLayout>
  );
}
