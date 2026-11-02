import React from "react";
import { Metadata } from "next";

import { FormLayout } from "@/components/layout/form-layout";
import { KirtanSaanjhVolunteerDetail } from "@/components/kirtan-saanjh/kirtan-saanjh-volunteer-detail";

export const metadata: Metadata = {
  title: "Volunteer Details - Admin Panel",
};

export default function KirtanSaanjhVolunteerDetailPage() {
  return (
    <FormLayout
      title="Volunteer Details"
      subtitle="View and manage volunteer registration details"
      fallbackRoute="/kirtan-saanjh/volunteers"
    >
      <KirtanSaanjhVolunteerDetail />
    </FormLayout>
  );
}
