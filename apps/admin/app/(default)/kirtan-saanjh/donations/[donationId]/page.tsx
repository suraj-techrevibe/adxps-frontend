import React from "react";
import { Metadata } from "next";

import { FormLayout } from "@/components/layout/form-layout";
import { KirtanSaanjhDonationDetail } from "@/components/kirtan-saanjh/kirtan-saanjh-donation-detail";

export const metadata: Metadata = {
  title: "Donation Details - Admin Panel",
};

export default function KirtanSaanjhDonationDetailPage() {
  return (
    <FormLayout
      title="Donation Details"
      subtitle="View donation details"
      fallbackRoute="/kirtan-saanjh/donations"
    >
      <KirtanSaanjhDonationDetail />
    </FormLayout>
  );
}
