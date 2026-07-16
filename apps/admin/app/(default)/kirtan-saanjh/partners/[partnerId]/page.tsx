import React from "react";
import { Metadata } from "next";

import { FormLayout } from "@/components/layout/form-layout";
import { KirtanSaanjhPartnerDetail } from "@/components/kirtan-saanjh/kirtan-saanjh-partner-detail";

export const metadata: Metadata = {
  title: "Partner Details - Admin Panel",
};

export default function KirtanSaanjhPartnerDetailPage() {
  return (
    <FormLayout
      title="Partner Details"
      subtitle="View and manage partner registration details"
      fallbackRoute="/kirtan-saanjh/partners"
    >
      <KirtanSaanjhPartnerDetail />
    </FormLayout>
  );
}
