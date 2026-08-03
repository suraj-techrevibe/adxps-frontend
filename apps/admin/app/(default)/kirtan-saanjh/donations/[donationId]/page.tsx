import React from "react";
import { Metadata } from "next";

import { FormLayout } from "@/components/layout/form-layout";
import { KirtanSaanjhDonationDetail } from "@/components/kirtan-saanjh/kirtan-saanjh-contribution-detail";

export const metadata: Metadata = {
  title: "Contribution Details - Admin Panel",
};

export default function KirtanSaanjhDonationDetailPage() {
  return (
    <FormLayout
      title="Contribution Details"
      subtitle="View contribution details"
      fallbackRoute="/kirtan-saanjh/donations"
    >
      <KirtanSaanjhDonationDetail />
    </FormLayout>
  );
}
