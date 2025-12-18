import React from "react";
import { Metadata } from "next";

import { ViewLayout } from "@/components/layout/view-layout";
import { TaxFilingDetail } from "@/components/taxation/tax-filing-detail";

export const metadata: Metadata = {
  title: "File Tax Detail - Admin Panel",
};

export default function EventBookingDetailPage() {
  return (
    <ViewLayout
      title="File Tax Detail"
      subtitle="Here's a detailed information about a tax filing."
      fallbackRoute="/tax-filings"
    >
      <TaxFilingDetail />
    </ViewLayout>
  );
}
