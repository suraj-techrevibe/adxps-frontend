import { Metadata } from "next";
import { ListLayout } from "@/components/layout/list-layout";
import { SiteContentManager } from "@/components/site-content/site-content-manager";

export const metadata: Metadata = {
  title: "Site Content - ADXPS",
};

export default function SiteContentPage() {
  return (
    <ListLayout
      title="Terms & Policies"
      subtitle="Manage the legal documents shown across each public site."
    >
      <SiteContentManager />
    </ListLayout>
  );
}
