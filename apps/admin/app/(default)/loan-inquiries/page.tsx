import React from "react";
import { Metadata } from "next";

import { ListLayout } from "@/components/layout/list-layout";
import { LoanInquiryTable } from "@/components/taxation/loan-inquiry-table";

export const metadata: Metadata = {
  title: "Loan Inquiries - Admin Panel",
};

export default function LoanInquiryListPage() {
  return (
    <ListLayout
      title="Loan Inquiries"
      subtitle="Here's a list of all the loan inquiries."
    >
      <LoanInquiryTable />
    </ListLayout>
  );
}
