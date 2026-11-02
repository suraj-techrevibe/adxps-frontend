import React from "react";
import { Metadata } from "next";

import { ViewLayout } from "@/components/layout/view-layout";
import { LoanInquiryDetail } from "@/components/taxation/loan-inquiry-detail";

export const metadata: Metadata = {
  title: "Loan Inquiry Detail - Admin Panel",
};

export default function LoanInquiryDetailPage() {
  return (
    <ViewLayout
      title="Loan Inquiry Detail"
      subtitle="Here's a detailed information about a loan inquiry."
      fallbackRoute="/loan-inquiries"
    >
      <LoanInquiryDetail />
    </ViewLayout>
  );
}
