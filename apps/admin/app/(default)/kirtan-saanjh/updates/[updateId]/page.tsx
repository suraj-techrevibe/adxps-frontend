import { Metadata } from "next";
import { FormLayout } from "@/components/layout/form-layout";
import { KirtanSaanjhUpdateDetail } from "@/components/kirtan-saanjh/kirtan-saanjh-update-detail";

export const metadata: Metadata = {
  title: "Update Details - Admin Panel",
};

export default function KirtanSaanjhUpdateDetailPage() {
  return (
    <FormLayout
      title="Update Details"
      subtitle="View and edit a community update"
      fallbackRoute="/kirtan-saanjh/updates"
    >
      <KirtanSaanjhUpdateDetail />
    </FormLayout>
  );
}
